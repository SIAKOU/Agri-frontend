import { useState, useEffect, type ElementType } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/select";
import { Loader } from "@/components/ui/Loader";
import { api } from "@/services/api";
import {
  Plus as PlusIcon,
  Users as UserGroupIcon,
  Search as MagnifyingGlassIcon,
  FileText as DocumentTextIcon,
  ThumbsUp as HandThumbUpIcon,
  MessageCircle as ChatBubbleLeftRightIcon,
  MapPin,
  Tag,
  Calendar,
  Eye,
  Share2,
  Bookmark,
  MoreHorizontal,
  TrendingUp,
  UsersRound,
  Globe,
  Crown,
  Award,
  Zap,
  Sparkles,
  Leaf,
  Wheat,
  Tractor,
  CloudRain,
} from "lucide-react";

interface Group {
  id: string;
  name: string;
  description?: string;
  type: string;
  is_public: boolean;
  member_count: number;
  post_count: number;
  location?: string;
  tags?: string[];
  created_at: string;
  is_member: boolean;
  is_admin?: boolean;
  category: string;
  activity_level: "high" | "medium" | "low";
  image_url?: string;
}

interface Post {
  id: string;
  title?: string;
  content: string;
  author_name: string;
  author_avatar?: string;
  group_name: string;
  group_id: string;
  created_at: string;
  like_count: number;
  comment_count: number;
  view_count: number;
  is_liked: boolean;
  is_saved: boolean;
  media_urls?: string[];
  tags?: string[];
  category: string;
}

interface Category {
  id: string;
  name: string;
  icon: ElementType;
  color: string;
  count: number;
}

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<"groups" | "posts" | "discover">(
    "groups"
  );
  const [groups, setGroups] = useState<Group[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [showCreatePostModal, setShowCreatePostModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [groupForm, setGroupForm] = useState({
    name: "",
    description: "",
    type: "public",
    is_public: true,
    location: "",
    tags: "",
    category: "general",
  });

  const [postForm, setPostForm] = useState({
    title: "",
    content: "",
    group_id: "",
    type: "text",
    tags: "",
  });

  const categories: Category[] = [
    {
      id: "all",
      name: "Toutes",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
      count: 0,
    },
    {
      id: "cereals",
      name: "Céréales",
      icon: Wheat,
      color: "from-amber-500 to-orange-500",
      count: 12,
    },
    {
      id: "vegetables",
      name: "Légumes",
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
      count: 8,
    },
    {
      id: "livestock",
      name: "Élevage",
      icon: UsersRound,
      color: "from-red-500 to-pink-500",
      count: 6,
    },
    {
      id: "equipment",
      name: "Matériel",
      icon: Tractor,
      color: "from-gray-500 to-slate-500",
      count: 4,
    },
    {
      id: "climate",
      name: "Climat",
      icon: CloudRain,
      color: "from-cyan-500 to-blue-500",
      count: 7,
    },
    {
      id: "organic",
      name: "Bio",
      icon: Sparkles,
      color: "from-lime-500 to-green-500",
      count: 5,
    },
  ];

  useEffect(() => {
    if (activeTab === "groups") {
      loadGroups();
    } else if (activeTab === "posts") {
      loadPosts();
    }
  }, [activeTab, searchQuery, filterType, selectedCategory]);

  const loadGroups = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        per_page: "20",
        ...(searchQuery && { query: searchQuery }),
        ...(filterType !== "all" && { type: filterType }),
        ...(selectedCategory !== "all" && { category: selectedCategory }),
      });
      const response = await api.get(`/community/groups?${params}`);
      setGroups(response.data.groups || []);
    } catch (error) {
      console.error("Error loading groups:", error);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    try {
      const response = await api.get("/community/posts");
      setPosts(response.data.posts || []);
    } catch (error) {
      console.error("Error loading posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const createGroup = async () => {
    try {
      setLoading(true);
      const groupData = {
        ...groupForm,
        tags: groupForm.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };
      await api.post("/community/groups", groupData);
      setShowCreateGroupModal(false);
      setGroupForm({
        name: "",
        description: "",
        type: "public",
        is_public: true,
        location: "",
        tags: "",
        category: "general",
      });
      loadGroups();
    } catch (error: any) {
      alert(
        error.response?.data?.detail || "Erreur lors de la création du groupe"
      );
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    try {
      setLoading(true);
      await api.post("/community/posts", postForm);
      setShowCreatePostModal(false);
      setPostForm({
        title: "",
        content: "",
        group_id: "",
        type: "text",
        tags: "",
      });
      loadPosts();
    } catch (error: any) {
      alert(
        error.response?.data?.detail || "Erreur lors de la création du post"
      );
    } finally {
      setLoading(false);
    }
  };

  const joinGroup = async (groupId: string) => {
    try {
      await api.post(`/community/groups/${groupId}/join`);
      loadGroups();
    } catch (error: any) {
      alert(error.response?.data?.detail || "Erreur lors de l'adhésion");
    }
  };

  const leaveGroup = async (groupId: string) => {
    if (confirm("Quitter ce groupe ?")) {
      try {
        await api.post(`/community/groups/${groupId}/leave`);
        loadGroups();
      } catch (error: any) {
        alert(error.response?.data?.detail || "Erreur");
      }
    }
  };

  const likePost = async (postId: string) => {
    try {
      await api.post(`/community/posts/${postId}/like`);
      loadPosts();
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const savePost = async (postId: string) => {
    try {
      await api.post(`/community/posts/${postId}/save`);
      loadPosts();
    } catch (error) {
      console.error("Error saving post:", error);
    }
  };

  const getActivityLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "medium":
        return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      case "low":
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getActivityLevelText = (level: string) => {
    switch (level) {
      case "high":
        return "Élevée";
      case "medium":
        return "Moyenne";
      case "low":
        return "Faible";
      default:
        return level;
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-emerald-50/10 dark:from-gray-900 dark:via-blue-900/5 dark:to-emerald-900/5">
        {/* Enhanced Header */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/60 dark:border-gray-700/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl shadow-lg">
                    <UsersRound className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
                      Communauté Agricole
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mt-2">
                      Rejoignez la plus grande communauté d'agriculteurs et
                      échangez avec des experts
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-4 sm:gap-6 mt-4 sm:mt-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>
                      <strong className="text-gray-900 dark:text-white">
                        1,247
                      </strong>{" "}
                      membres en ligne
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    <span>
                      <strong className="text-gray-900 dark:text-white">
                        45
                      </strong>{" "}
                      discussions actives
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Award className="h-4 w-4 text-amber-500" />
                    <span>
                      <strong className="text-gray-900 dark:text-white">
                        12
                      </strong>{" "}
                      experts certifiés
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Button
                  onClick={() => setShowCreatePostModal(true)}
                  className="px-4 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
                >
                  <DocumentTextIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span className="hidden xs:inline">Nouveau Post</span>
                  <span className="xs:hidden">Post</span>
                </Button>
                <Button
                  variant="default"
                  onClick={() => setShowCreateGroupModal(true)}
                  className="px-4 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-semibold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
                >
                  <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span className="hidden xs:inline">Créer un Groupe</span>
                  <span className="xs:hidden">Groupe</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Enhanced Tabs */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 sm:mb-6">
              <nav className="flex flex-wrap gap-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-1.5 sm:p-2 border border-gray-200/60 dark:border-gray-700/60 w-full md:w-auto">
                {[
                  {
                    key: "groups",
                    label: "Groupes",
                    icon: UserGroupIcon,
                    count: groups.length,
                  },
                  {
                    key: "posts",
                    label: "Posts",
                    icon: DocumentTextIcon,
                    count: posts.length,
                  },
                  {
                    key: "discover",
                    label: "Découverte",
                    icon: Sparkles,
                    count: 0,
                  },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as any)}
                      className={`flex items-center px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg sm:rounded-xl transition-all duration-200 ${
                        activeTab === tab.key
                          ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg"
                          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-gray-700/50"
                      }`}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                      <span className="hidden xs:inline">{tab.label}</span>
                      <span className="xs:hidden">{tab.label.substring(0, 3)}</span>
                      {tab.count > 0 && (
                        <span
                          className={`ml-1.5 sm:ml-2 px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs rounded-full ${
                            activeTab === tab.key
                              ? "bg-white/20 text-white"
                              : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full md:w-auto">
                <div className="relative flex-1">
                  <MagnifyingGlassIcon className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <Input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setSearchQuery(e.target.value)
                    }
                    className="pl-9 sm:pl-11 pr-3 sm:pr-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/60 dark:border-gray-700/60 text-sm sm:text-base"
                  />
                </div>
                <Select
                  value={filterType}
                  onValueChange={(value) => setFilterType(value)}
                  className="rounded-xl sm:rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200/60 dark:border-gray-700/60 text-sm"
                  options={[
                    { value: "all", label: "Tous" },
                    { value: "public", label: "Public" },
                    { value: "private", label: "Privé" },
                  ]}
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                        : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-700/50 border border-gray-200/60 dark:border-gray-700/60"
                    }`}
                  >
                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                    <span className="hidden xs:inline">{category.name}</span>
                    <span className="xs:hidden">{category.name.substring(0, 3)}</span>
                    <span
                      className={`ml-1.5 sm:ml-2 px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs rounded-full ${
                        selectedCategory === category.id
                          ? "bg-white/20 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex justify-center py-12 sm:py-20">
              <div className="text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4">
                  <Loader />
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                  Chargement de la communauté...
                </p>
              </div>
            </div>
          ) : (
            <>
              {activeTab === "groups" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                    >
                      {/* Group Header */}
                      <div className="p-4 sm:p-6 border-b border-gray-200/60 dark:border-gray-700/60">
                        <div className="flex items-start justify-between mb-3 sm:mb-4">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-r ${
                                group.is_public
                                  ? "from-blue-500 to-cyan-500"
                                  : "from-purple-500 to-pink-500"
                              } flex items-center justify-center shadow-lg`}
                            >
                              <UserGroupIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white truncate">
                                {group.name}
                              </h3>
                              <div className="flex flex-wrap items-center gap-1 mt-1">
                                <span
                                  className={`px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-bold rounded-lg ${
                                    group.is_public
                                      ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                      : "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                                  }`}
                                >
                                  {group.is_public ? "Public" : "Privé"}
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-bold rounded-lg ${getActivityLevelColor(
                                    group.activity_level
                                  )}`}
                                >
                                  {getActivityLevelText(group.activity_level)}
                                </span>
                                {group.is_admin && (
                                  <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm line-clamp-2">
                          {group.description || "Aucune description fournie"}
                        </p>
                      </div>

                      {/* Group Stats */}
                      <div className="p-4 sm:p-6">
                        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-3 sm:mb-4">
                          <div className="text-center">
                            <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                              {group.member_count}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Membres
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                              {group.post_count}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Posts
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                              {group.tags?.length || 0}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Tags
                            </div>
                          </div>
                        </div>

                        {/* Location and Tags */}
                        <div className="space-y-2 sm:space-y-3">
                          {group.location && (
                            <div className="flex items-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                              <span className="truncate">{group.location}</span>
                            </div>
                          )}

                          {group.tags && group.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {group.tags.slice(0, 2).map((tag, index) => (
                                <span
                                  key={index}
                                  className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {group.tags.length > 2 && (
                                <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 text-gray-500 text-xs">
                                  +{group.tags.length - 2}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Action Button */}
                        <div className="mt-4 sm:mt-6">
                          {group.is_member ? (
                            <Button
                              variant="secondary"
                              onClick={() => leaveGroup(group.id)}
                              className="w-full py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-300 dark:border-gray-600 hover:border-red-300 dark:hover:border-red-600 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm sm:text-base"
                            >
                              Quitter
                            </Button>
                          ) : (
                            <Button
                              variant="default"
                              onClick={() => joinGroup(group.id)}
                              className="w-full py-2 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-semibold text-sm sm:text-base"
                            >
                              Rejoindre
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-4 sm:p-6 hover:shadow-xl transition-all duration-300"
                    >
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg">
                            {post.author_name[0].toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                              {post.author_name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                              <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                {post.group_name}
                              </span>
                              <span>•</span>
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>
                                {new Date(post.created_at).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg sm:rounded-xl transition-colors">
                          <MoreHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        </button>
                      </div>

                      {/* Post Content */}
                      <div className="mb-4 sm:mb-6">
                        {post.title && (
                          <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                            {post.title}
                          </h2>
                        )}
                        <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                          {post.content}
                        </p>

                        {/* Tags */}
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                            {post.tags.slice(0, 3).map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs sm:text-sm"
                              >
                                <Tag className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                                {tag}
                              </span>
                            ))}
                            {post.tags.length > 3 && (
                              <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs sm:text-sm">
                                +{post.tags.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Post Stats and Actions */}
                      <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200/60 dark:border-gray-700/60">
                        <div className="flex items-center space-x-3 sm:space-x-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                          <button
                            onClick={() => likePost(post.id)}
                            className={`flex items-center space-x-1 transition-colors ${
                              post.is_liked
                                ? "text-red-500"
                                : "hover:text-red-500"
                            }`}
                          >
                            <HandThumbUpIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>{post.like_count}</span>
                          </button>
                          <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                            <ChatBubbleLeftRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>{post.comment_count}</span>
                          </button>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span>{post.view_count}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <button
                            onClick={() => savePost(post.id)}
                            className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-colors ${
                              post.is_saved
                                ? "text-amber-500 bg-amber-50 dark:bg-amber-900/20"
                                : "text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                            }`}
                          >
                            <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                          <button className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg sm:rounded-xl transition-colors">
                            <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Empty States */}
          {!loading && groups.length === 0 && activeTab === "groups" && (
            <div className="text-center py-12 sm:py-20">
              <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl sm:rounded-3xl flex items-center justify-center">
                <UserGroupIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                Aucun groupe trouvé
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 max-w-md mx-auto text-sm sm:text-base">
                {searchQuery || selectedCategory !== "all"
                  ? "Aucun groupe ne correspond à vos critères de recherche. Essayez de modifier vos filtres."
                  : "Soyez le premier à créer un groupe et à démarrer une nouvelle communauté !"}
              </p>
              <Button
                onClick={() => setShowCreateGroupModal(true)}
                className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-semibold rounded-xl sm:rounded-2xl px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base"
              >
                <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Créer un groupe
              </Button>
            </div>
          )}
        </div>

        {/* Enhanced Create Group Modal */}
        <Modal
          open={showCreateGroupModal}
          onClose={() => setShowCreateGroupModal(false)}
          title="Créer une nouvelle communauté"
        >
          <div className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Input
                value={groupForm.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setGroupForm({ ...groupForm, name: e.target.value })
                }
                placeholder="Ex: Producteurs de Maïs Bio"
                required
                className="rounded-xl"
              />

              <Select
                value={groupForm.category}
                onValueChange={(value) =>
                  setGroupForm({ ...groupForm, category: value })
                }
              >
                {categories
                  .filter((cat) => cat.id !== "all")
                  .map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Description *
              </label>
              <textarea
                value={groupForm.description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setGroupForm({ ...groupForm, description: e.target.value })
                }
                rows={3}
                className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 text-sm sm:text-base"
                placeholder="Décrivez l'objectif de votre groupe..."
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Select
                value={groupForm.type}
                onValueChange={(value) =>
                  setGroupForm({ ...groupForm, type: value })
                }
              >
                {[
                  { value: "public", label: "Public - Ouvert à tous" },
                  { value: "private", label: "Privé - Sur invitation" },
                  {
                    value: "professional",
                    label: "Professionnel - Vérification requise",
                  },
                ].map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </Select>

              <Input
                value={groupForm.location}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setGroupForm({ ...groupForm, location: e.target.value })
                }
                placeholder="Ex: Région Centre, France"
                className="rounded-xl"
              />
            </div>

            <Input
              value={groupForm.tags}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setGroupForm({ ...groupForm, tags: e.target.value })
              }
              placeholder="Ex: maïs, bio, irrigation"
              helperText="Ces tags aideront les membres à trouver votre groupe"
              className="rounded-xl"
            />

            <div className="flex justify-end space-x-3 sm:space-x-4 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button
                variant="secondary"
                onClick={() => setShowCreateGroupModal(false)}
                className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-base"
              >
                Annuler
              </Button>
              <Button
                onClick={createGroup}
                disabled={
                  !groupForm.name.trim() || !groupForm.description.trim()
                }
                className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-semibold disabled:opacity-50 text-sm sm:text-base"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Créer
              </Button>
            </div>
          </div>
        </Modal>

        {/* Enhanced Create Post Modal */}
        <Modal
          open={showCreatePostModal}
          onClose={() => setShowCreatePostModal(false)}
          title="Créer une nouvelle publication"
        >
          <div className="space-y-4 sm:space-y-6">
            <Select
              value={postForm.group_id}
              onValueChange={(value) =>
                setPostForm({ ...postForm, group_id: value })
              }
              required
            >
              {groups
                .filter((g) => g.is_member)
                .map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
            </Select>

            <Input
              value={postForm.title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPostForm({ ...postForm, title: e.target.value })
              }
              placeholder="Donnez un titre à votre publication..."
              className="rounded-xl"
            />

            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Contenu *
              </label>
              <textarea
                value={postForm.content}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setPostForm({ ...postForm, content: e.target.value })
                }
                rows={4}
                className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 text-sm sm:text-base"
                placeholder="Partagez vos expériences..."
                required
              />
            </div>

            <Input
              value={postForm.tags}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPostForm({ ...postForm, tags: e.target.value })
              }
              placeholder="Ex: conseils, problème, solution"
              helperText="Ajoutez des tags pour mieux catégoriser votre publication"
              className="rounded-xl"
            />

            <div className="flex justify-end space-x-3 sm:space-x-4 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button
                variant="secondary"
                onClick={() => setShowCreatePostModal(false)}
                className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-base"
              >
                Annuler
              </Button>
              <Button
                onClick={createPost}
                disabled={!postForm.content.trim() || !postForm.group_id}
                className="px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold disabled:opacity-50 text-sm sm:text-base"
              >
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Publier
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  );
}
