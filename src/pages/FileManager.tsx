import { useState, useEffect, useRef } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/select'
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/Table'
import { Loader } from '@/components/ui/Loader'
import { api } from '@/services/api'
import { downloadBlob } from '@/utils/download'
import { 
  Search as MagnifyingGlassIcon,
  Image as PhotoIcon,
  Video as VideoCameraIcon,
  Music as MusicalNoteIcon,
  FileText as DocumentTextIcon,
  File as DocumentIcon,
  Folder as FolderIcon,
  Upload as CloudArrowUpIcon,
  Eye as EyeIcon,
  Trash2 as TrashIcon,
  Download as DownloadIcon,
  FolderPlus,
  Globe as GlobeAltIcon,
  Lock as LockClosedIcon,
  Share2,
  Grid,
  List,
  MoreVertical,
  Edit,
  Copy,
  Move,
  Archive
} from 'lucide-react'

interface FileItem {
  id: string
  original_name: string
  filename: string
  mime_type: string
  file_type: string
  file_size: number
  storage_url?: string
  is_public: boolean
  is_downloadable: boolean
  description?: string
  download_count: number
  view_count: number
  created_at: string
  uploader_name: string
  expires_at?: string
}

interface Folder {
  id: string
  name: string
  description?: string
  path: string
  parent_id?: string
  file_count: number
  folder_count: number
  created_at: string
  owner_name: string
  is_shared: boolean
}

export default function FileManagerPage() {
  const [files, setFiles] = useState<FileItem[]>([])
  const [folders, setFolders] = useState<Folder[]>([])
  const [currentFolder, setCurrentFolder] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [showCreateFolderModal, setShowCreateFolderModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showFileDetailsModal, setShowFileDetailsModal] = useState(false)
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [fileTypeFilter, setFileTypeFilter] = useState('all')
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [folderForm, setFolderForm] = useState({
    name: '',
    description: '',
    is_shared: false
  })

  const [uploadForm, setUploadForm] = useState({
    description: '',
    is_public: false,
    is_downloadable: true,
    folder_id: currentFolder || '',
    tags: [] as string[],
    expires_at: ''
  })

  const [stats, setStats] = useState({
    total_files: 0,
    total_size: 0,
    storage_used: 0,
    files_by_type: {} as Record<string, number>,
    storage_limit: 10737418240, // 10GB
    folders_count: 0
  })

  useEffect(() => {
    loadFiles()
    loadFolders()
    loadStats()
  }, [currentFolder, searchQuery, fileTypeFilter])

  const loadFiles = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        per_page: '50',
        ...(searchQuery && { query: searchQuery }),
        ...(fileTypeFilter !== 'all' && { file_type: fileTypeFilter }),
        ...(currentFolder && { folder_id: currentFolder })
      })
      const response = await api.get(`/files/files?${params}`)
      // Ensure files is always an array
      setFiles(Array.isArray(response.data.files) ? response.data.files : [])
    } catch (error) {
      console.error('Error loading files:', error)
      setFiles([])
    } finally {
      setLoading(false)
    }
  }

  const loadFolders = async () => {
    try {
      const response = await api.get('/files/folders')
      // Ensure folders is always an array
      setFolders(Array.isArray(response.data) ? response.data : [])
    } catch (error) {
      console.error('Error loading folders:', error)
      setFolders([])
    }
  }

  const loadStats = async () => {
    try {
      const response = await api.get('/files/stats')
      // Ensure stats.files_by_type is always an object
      setStats({
        ...response.data,
        files_by_type: response.data.files_by_type || {}
      })
    } catch (error) {
      console.error('Error loading stats:', error)
      setStats({
        total_files: 0,
        total_size: 0,
        storage_used: 0,
        files_by_type: {},
        storage_limit: 10737418240, // 10GB
        folders_count: 0
      })
    }
  }

  const uploadFiles = async (files: FileList) => {
    setUploading(true)
    try {
      const formData = new FormData()
      Array.from(files).forEach(file => formData.append('files', file))
      
      if (uploadForm.folder_id) formData.append('folder_id', uploadForm.folder_id)
      if (uploadForm.description) formData.append('description', uploadForm.description)
      formData.append('is_public', uploadForm.is_public.toString())
      formData.append('is_downloadable', uploadForm.is_downloadable.toString())

      await api.post('/files/upload-multiple', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      loadFiles()
      loadStats()
      setShowUploadModal(false)
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Erreur lors du téléchargement')
    } finally {
      setUploading(false)
    }
  }

  const createFolder = async () => {
    try {
      await api.post('/files/folders', {
        ...folderForm,
        parent_id: currentFolder
      })
      setShowCreateFolderModal(false)
      setFolderForm({ name: '', description: '', is_shared: false })
      loadFolders()
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Erreur lors de la création du dossier')
    }
  }

  const downloadFile = async (file: FileItem) => {
    // Safety check
    if (!file || !file.id) {
      alert('Fichier invalide')
      return
    }
    
    try {
      const response = await api.get(`/files/files/${file.id}/download`, {
        responseType: 'blob'
      })
      downloadBlob(response.data, file.original_name, file.mime_type)
    } catch (error: any) {
      alert('Erreur lors du téléchargement')
    }
  }

  const bulkDelete = async () => {
    if (selectedFiles.length === 0) return
    if (confirm(`Supprimer ${selectedFiles.length} fichiers ?`)) {
      try {
        // Filter out any empty IDs
        const validFileIds = selectedFiles.filter(id => id)
        if (validFileIds.length === 0) return
        
        await api.post('/files/bulk-operation', {
          file_ids: validFileIds,
          operation: 'delete'
        })
        setSelectedFiles([])
        loadFiles()
        loadStats()
      } catch (error: any) {
        alert('Erreur lors de la suppression en lot')
      }
    }
  }

  const getFileIcon = (mimeType: string) => {
    // Handle case where mimeType might be undefined
    if (!mimeType) return <DocumentIcon className="w-5 h-5" />
    if (mimeType.startsWith('image/')) return <PhotoIcon className="w-5 h-5" />
    if (mimeType.startsWith('video/')) return <VideoCameraIcon className="w-5 h-5" />
    if (mimeType.startsWith('audio/')) return <MusicalNoteIcon className="w-5 h-5" />
    if (mimeType.includes('pdf')) return <DocumentTextIcon className="w-5 h-5" />
    return <DocumentIcon className="w-5 h-5" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Gestionnaire de Fichiers</h1>
                <p className="text-gray-600 mt-1">
                  Gérez vos documents, images et fichiers agricoles
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setShowCreateFolderModal(true)}>
                  <FolderPlus className="w-5 h-5 mr-2" />
                  Nouveau Dossier
                </Button>
                <Button variant="default" onClick={() => setShowUploadModal(true)}>
                  <CloudArrowUpIcon className="w-5 h-5 mr-2" />
                  Télécharger
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <DocumentIcon className="w-8 h-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Fichiers</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.total_files}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <DownloadIcon className="w-8 h-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Stockage</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatFileSize(stats.storage_used)}
                    <span className="text-sm font-normal text-gray-500 block">
                      sur {formatFileSize(stats.storage_limit)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <FolderIcon className="w-8 h-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Dossiers</p>
                  <p className="text-2xl font-semibold text-gray-900">{folders.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <PhotoIcon className="w-8 h-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Images</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {(stats.files_by_type && stats.files_by_type['image']) || 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <GlobeAltIcon className="w-8 h-8 text-indigo-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Public</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {files ? files.filter(f => f?.is_public).length : 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Breadcrumb */}
          {currentFolder && (
            <nav className="flex mb-4" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-4">
                <li>
                  <button
                    onClick={() => setCurrentFolder(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Racine
                  </button>
                </li>
                <li className="text-gray-900">Dossier actuel</li>
              </ol>
            </nav>
          )}

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                  <Input
                                    type="text"
                                    placeholder="Rechercher des fichiers..."
                                    value={searchQuery}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                                    className="pl-10"
                                  />
                                </div>
                              </div>
                              
                              <div className="flex gap-2">
                                <Select
                                  value={fileTypeFilter}
                                  onValueChange={(value) => setFileTypeFilter(value)}
                                  options={[
                                    { value: 'all', label: 'Tous les types' },
                                    { value: 'image', label: 'Images' },
                                    { value: 'document', label: 'Documents' },
                                    { value: 'video', label: 'Vidéos' },
                                    { value: 'audio', label: 'Audio' }
                                  ]}
                                />
                                
                                <Select
                                  value={sortBy}
                                  onValueChange={(value) => setSortBy(value as any)}
                                  options={[
                                    { value: 'name', label: 'Nom' },
                                    { value: 'date', label: 'Date' },
                                    { value: 'size', label: 'Taille' }
                                  ]}
                                />              
              <button 
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
              
              <div className="flex border border-gray-300 rounded-md overflow-hidden">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'bg-white'} text-gray-700 hover:bg-gray-50`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'bg-white'} text-gray-700 hover:bg-gray-50`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {selectedFiles.length > 0 && (
              <div className="flex gap-2">
                <Button variant="secondary" onClick={bulkDelete}>
                  <TrashIcon className="w-4 h-4 mr-2" />
                  Supprimer ({selectedFiles.length})
                </Button>
                <Button variant="secondary">
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager
                </Button>
              </div>
            )}
          </div>

          {/* File List/Grid View */}
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : viewMode === 'list' ? (
            <div className="bg-white rounded-lg shadow">
              <Table>
                <THead>
                  <TR>
                    <TH>
                      <input 
                        type="checkbox" 
                        onChange={(e) => {
                          if (e.target.checked && files) {
                            setSelectedFiles(files.map(f => f?.id || ''))
                          } else {
                            setSelectedFiles([])
                          }
                        }}
                        checked={selectedFiles.length === files.length && files.length > 0}
                      />
                    </TH>
                    <TH>Nom</TH>
                    <TH>Type</TH>
                    <TH>Taille</TH>
                    <TH>Statut</TH>
                    <TH>Date</TH>
                    <TH>Actions</TH>
                  </TR>
                </THead>
                <TBody>
                  {files.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-4">
                        Aucun fichier trouvé
                      </td>
                    </tr>
                  ) : (
                    files.map(file => (
                      <TR key={file?.id || Math.random()}>
                        <TD>
                          <input 
                            type="checkbox" 
                            checked={selectedFiles.includes(file?.id || '')}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedFiles([...selectedFiles, file?.id || ''])
                              } else {
                                setSelectedFiles(selectedFiles.filter(id => id !== (file?.id || '')))
                              }
                            }}
                          />
                        </TD>
                        <TD>
                          <div className="flex items-center">
                            <div className="text-gray-400 mr-3">
                              {getFileIcon(file?.mime_type)}
                            </div>
                            <div>
                              <div className="font-medium">{file?.original_name || 'Nom inconnu'}</div>
                              <div className="text-sm text-gray-500">{file?.filename || 'Fichier sans nom'}</div>
                            </div>
                          </div>
                        </TD>
                        <TD>
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                            {file?.file_type || 'Type inconnu'}
                          </span>
                        </TD>
                        <TD>{formatFileSize(file?.file_size || 0)}</TD>
                        <TD>
                          <div className="flex items-center">
                            {(file?.is_public) ? (
                              <GlobeAltIcon className="w-4 h-4 text-green-500 mr-1" />
                            ) : (
                              <LockClosedIcon className="w-4 h-4 text-gray-500 mr-1" />
                            )}
                            <span className="text-sm">
                              {file?.is_public ? 'Public' : 'Privé'}
                            </span>
                          </div>
                        </TD>
                        <TD>{file?.created_at ? new Date(file.created_at).toLocaleDateString() : 'Date inconnue'}</TD>
                        <TD>
                          <div className="flex space-x-2">
                            <Button 
                              variant="secondary" 
                              className="text-sm px-3 py-1"
                              onClick={() => {
                                setSelectedFile(file || null)
                                setShowFileDetailsModal(true)
                              }}
                            >
                              <EyeIcon className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="secondary" 
                              className="text-sm px-3 py-1"
                              onClick={() => file && downloadFile(file)}
                            >
                              <DownloadIcon className="w-4 h-4" />
                            </Button>
                            <div className="relative group">
                              <Button 
                                variant="secondary" 
                                className="text-sm px-3 py-1"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                                <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                  <Edit className="w-4 h-4 inline mr-2" />
                                  Renommer
                                </button>
                                <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                  <Copy className="w-4 h-4 inline mr-2" />
                                  Copier
                                </button>
                                <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                  <Move className="w-4 h-4 inline mr-2" />
                                  Déplacer
                                </button>
                                <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                  <Share2 className="w-4 h-4 inline mr-2" />
                                  Partager
                                </button>
                                <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                  <Archive className="w-4 h-4 inline mr-2" />
                                  Archiver
                                </button>
                              </div>
                            </div>
                          </div>
                        </TD>
                      </TR>
                    ))
                  )}
                </TBody>
              </Table>
            </div>
          ) : (
            // Grid View
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {files.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <FolderIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun fichier</h3>
                  <p className="mt-1 text-sm text-gray-500">Commencez par télécharger des fichiers</p>
                </div>
              ) : (
                files.map(file => (
                  <div 
                    key={file?.id || Math.random()} 
                    className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${selectedFiles.includes(file?.id || '') ? 'ring-2 ring-blue-500 border-blue-500' : 'border-gray-200'}`}
                  >
                    <div className="flex items-start justify-between">
                      <input 
                        type="checkbox" 
                        className="mt-1"
                        checked={selectedFiles.includes(file?.id || '')}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedFiles([...selectedFiles, file?.id || ''])
                          } else {
                            setSelectedFiles(selectedFiles.filter(id => id !== (file?.id || '')))
                          }
                        }}
                      />
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="mt-2 flex justify-center">
                      <div className="text-gray-400">
                        {getFileIcon(file?.mime_type)}
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {file?.original_name || 'Nom inconnu'}
                      </h3>
                      <p className="text-xs text-gray-500 truncate">
                        {file?.filename || 'Fichier sans nom'}
                      </p>
                      
                      <div className="mt-2 flex items-center text-xs text-gray-500">
                        <span>{formatFileSize(file?.file_size || 0)}</span>
                        <span className="mx-2">•</span>
                        <span>{file?.created_at ? new Date(file.created_at).toLocaleDateString() : 'Date inconnue'}</span>
                      </div>
                      
                      <div className="mt-2 flex items-center">
                        {(file?.is_public) ? (
                          <GlobeAltIcon className="w-3 h-3 text-green-500 mr-1" />
                        ) : (
                          <LockClosedIcon className="w-3 h-3 text-gray-500 mr-1" />
                        )}
                        <span className="text-xs text-gray-500">
                          {file?.is_public ? 'Public' : 'Privé'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex justify-between">
                      <Button 
                        variant="secondary" 
                        onClick={() => file && downloadFile(file)}
                      >
                        <DownloadIcon className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="secondary" 
                        onClick={() => {
                          setSelectedFile(file || null)
                          setShowFileDetailsModal(true)
                        }}
                      >
                        <EyeIcon className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Create Folder Modal */}
        <Modal
          open={showCreateFolderModal}
          onClose={() => setShowCreateFolderModal(false)}
          title="Créer un nouveau dossier"
        >
          <div className="space-y-4">
            <Input
              label="Nom du dossier"
              value={folderForm.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFolderForm({ ...folderForm, name: e.target.value })}
              placeholder="Mon nouveau dossier"
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={folderForm.description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFolderForm({ ...folderForm, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Description du dossier..."
              />
            </div>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={folderForm.is_shared}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFolderForm({ ...folderForm, is_shared: e.target.checked })}
                className="mr-2"
              />
              Dossier partagé
            </label>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="secondary" onClick={() => setShowCreateFolderModal(false)}>
                Annuler
              </Button>
              <Button onClick={createFolder} disabled={!folderForm.name.trim()}>
                Créer
              </Button>
            </div>
          </div>
        </Modal>

        {/* Upload Modal */}
        <Modal
          open={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          title="Télécharger des fichiers"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fichiers à télécharger
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400"
              >
                <CloudArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                  Cliquez pour sélectionner des fichiers ou glissez-déposez
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      uploadFiles(e.target.files)
                    }
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <Input
                value={uploadForm.description}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUploadForm({ ...uploadForm, description: e.target.value })}
                placeholder="Description des fichiers..."
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={uploadForm.is_public}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUploadForm({ ...uploadForm, is_public: e.target.checked })}
                  className="mr-2"
                />
                Fichiers publics
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={uploadForm.is_downloadable}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUploadForm({ ...uploadForm, is_downloadable: e.target.checked })}
                  className="mr-2"
                />
                Téléchargement autorisé
              </label>
            </div>

            {uploading && (
              <div className="text-center py-4">
                <Loader />
                <p className="text-sm text-gray-600 mt-2">Téléchargement en cours...</p>
              </div>
            )}
          </div>
        </Modal>

        {/* File Details Modal */}
        <Modal
          open={showFileDetailsModal}
          onClose={() => setShowFileDetailsModal(false)}
          title="Détails du fichier"
        >
          {selectedFile ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-gray-400">
                  {getFileIcon(selectedFile?.mime_type)}
                </div>
                <div>
                  <h3 className="text-lg font-medium">{selectedFile?.original_name || 'Nom inconnu'}</h3>
                  <p className="text-gray-600">{selectedFile?.description || 'Aucune description'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Taille:</strong> {formatFileSize(selectedFile?.file_size || 0)}
                </div>
                <div>
                  <strong>Type:</strong> {selectedFile?.file_type || 'Type inconnu'}
                </div>
                <div>
                  <strong>Vues:</strong> {selectedFile?.view_count || 0}
                </div>
                <div>
                  <strong>Téléchargements:</strong> {selectedFile?.download_count || 0}
                </div>
                <div>
                  <strong>Téléchargé par:</strong> {selectedFile?.uploader_name || 'Utilisateur inconnu'}
                </div>
                <div>
                  <strong>Date:</strong> {selectedFile?.created_at ? new Date(selectedFile.created_at).toLocaleDateString() : 'Date inconnue'}
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                {(selectedFile?.is_downloadable) && (
                  <Button onClick={() => downloadFile(selectedFile)}>
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                )}
                <Button variant="secondary" onClick={() => setShowFileDetailsModal(false)}>
                  Fermer
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <p>Aucun fichier sélectionné</p>
              <Button variant="secondary" onClick={() => setShowFileDetailsModal(false)} className="mt-4">
                Fermer
              </Button>
            </div>
          )}
        </Modal>
      </div>
    </AppLayout>
  )
}