import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { 
  Upload, 
  FileText, 
  Download,
  AlertCircle
} from 'lucide-react';

interface UserImportProps {
  onImport: (file: File) => void;
}

export function UserImport({ onImport }: UserImportProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleImport = () => {
    if (selectedFile) {
      onImport(selectedFile);
      setSelectedFile(null);
      setIsModalOpen(false);
    }
  };

  return (
    <>
      <Button variant="outline" onClick={() => setIsModalOpen(true)}>
        <Upload className="w-4 h-4 mr-2" />
        Import Users
      </Button>

      <Modal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedFile(null);
        }}
        title="Import Users"
      >
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center">
              <FileText className="w-5 h-5 text-blue-500 dark:text-blue-400 mr-2" />
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Import users from a CSV file. Make sure your file follows the required format.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-neutral-800 rounded-lg">
            <a 
              href="#" 
              className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center"
            >
              <Download className="w-4 h-4 mr-1" />
              Download template
            </a>
            <span className="text-xs text-gray-500 dark:text-neutral-400">
              CSV, XLSX up to 10MB
            </span>
          </div>

          <div 
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragging 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' 
                : 'border-gray-300 dark:border-neutral-700 hover:border-gray-400 dark:hover:border-neutral-600'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <Upload className="w-10 h-10 text-gray-400 dark:text-neutral-500 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-neutral-400 mb-1">
              <span className="text-blue-600 dark:text-blue-400 font-medium">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500 dark:text-neutral-500">
              CSV or Excel file
            </p>
            <input 
              id="file-input"
              type="file" 
              accept=".csv,.xlsx,.xls" 
              className="hidden" 
              onChange={handleFileChange}
            />
          </div>

          {selectedFile && (
            <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-gray-500 dark:text-neutral-400 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-neutral-400">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedFile(null)}
                  className="text-gray-400 hover:text-gray-500 dark:text-neutral-500 dark:hover:text-neutral-400"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {selectedFile && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-yellow-500 dark:text-yellow-400 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Review before importing
                  </h3>
                  <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
                    Please review the data in your file before importing. Duplicate entries will be skipped.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => {
              setIsModalOpen(false);
              setSelectedFile(null);
            }}>
              Cancel
            </Button>
            <Button 
              onClick={handleImport}
              disabled={!selectedFile}
            >
              Import Users
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}