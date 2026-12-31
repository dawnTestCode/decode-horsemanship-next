'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Plus, Edit2, Trash2, Eye, EyeOff, Loader2, Search, ArrowLeft, LogOut, Settings, Key, MessageSquare, Image, Video, Play, GripVertical, Users, MapPin, FileText, Utensils, Calendar, Sparkles, Fence, LayoutDashboard, MoreHorizontal, Tag } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import HorseForm, { HorseData } from '@/components/admin/HorseForm';
import GalleryForm, { GalleryItem } from '@/components/admin/GalleryForm';
import AdminLogin from '@/components/admin/AdminLogin';
import PasswordChangeForm from '@/components/admin/PasswordChangeForm';
import InquiriesPanel from '@/components/admin/InquiriesPanel';
import VolunteerContentForm from '@/components/admin/VolunteerContentForm';
import FieldAssignmentsEditor from '@/components/admin/FieldAssignmentsEditor';
import ProgramDatesEditor from '@/components/admin/ProgramDatesEditor';
import ProgramsEditor from '@/components/admin/ProgramsEditor';
import ProgramEnrollmentsEditor from '@/components/admin/ProgramEnrollmentsEditor';
import SummerCampSessionsEditor from '@/components/admin/SummerCampSessionsEditor';
import GroundworkSessionsEditor from '@/components/admin/GroundworkSessionsEditor';
import DustLeatherSessionsEditor from '@/components/admin/DustLeatherSessionsEditor';
import CopperLaceSessionsEditor from '@/components/admin/CopperLaceSessionsEditor';
import NoReinsSessionsEditor from '@/components/admin/NoReinsSessionsEditor';
import ProgramCalendar from '@/components/admin/ProgramCalendar';
import { Flame, Heart, Gem } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface VolunteerContent {
  id: string;
  section_key: string;
  title: string;
  content: string;
  content_type: 'richtext' | 'embed' | 'image' | 'pdf';
  is_visible: boolean;
  sort_order: number;
}

type AdminTab = 'overview' | 'horses' | 'gallery' | 'volunteers' | 'programs' | 'calendar';


// Sub-component for unified Programs tab with program selector
const UnifiedProgramsTab: React.FC = () => {
  const [programTab, setProgramTab] = useState<'groundwork' | 'dustleather' | 'copperlace' | 'noreins' | 'summercamp' | 'eal'>('groundwork');
  const [ealSubTab, setEalSubTab] = useState<'dates' | 'registrations' | 'programs'>('dates');

  return (
    <div>
      {/* Program selector */}
      <div className="flex gap-2 mb-6 pb-4 border-b border-stone-800 flex-wrap">
        <button
          onClick={() => setProgramTab('groundwork')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'groundwork'
              ? 'bg-stone-600 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Users size={16} />
          Groundwork
        </button>
        <button
          onClick={() => setProgramTab('dustleather')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'dustleather'
              ? 'bg-amber-700 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Flame size={16} />
          Dust & Leather
        </button>
        <button
          onClick={() => setProgramTab('copperlace')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'copperlace'
              ? 'bg-rose-700 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Gem size={16} />
          Copper & Lace
        </button>
        <button
          onClick={() => setProgramTab('noreins')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'noreins'
              ? 'bg-pink-700 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Heart size={16} />
          No Reins
        </button>
        <button
          onClick={() => setProgramTab('summercamp')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'summercamp'
              ? 'bg-amber-700 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Calendar size={16} />
          Summer Camp
        </button>
        <button
          onClick={() => setProgramTab('eal')}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            programTab === 'eal'
              ? 'bg-blue-700 text-white'
              : 'bg-stone-800/50 text-stone-400 hover:bg-stone-800 hover:text-stone-300'
          }`}
        >
          <Sparkles size={16} />
          All Workshops
        </button>
      </div>

      {/* Groundwork content */}
      {programTab === 'groundwork' && (
        <GroundworkSessionsEditor embedded />
      )}

      {/* Dust & Leather content */}
      {programTab === 'dustleather' && (
        <DustLeatherSessionsEditor embedded />
      )}

      {/* Copper & Lace content */}
      {programTab === 'copperlace' && (
        <CopperLaceSessionsEditor embedded />
      )}

      {/* No Reins content */}
      {programTab === 'noreins' && (
        <NoReinsSessionsEditor embedded />
      )}

      {/* Summer Camp content */}
      {programTab === 'summercamp' && (
        <SummerCampSessionsEditor embedded />
      )}

      {/* Workshops content with sub-tabs */}
      {programTab === 'eal' && (
        <div>
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setEalSubTab('dates')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                ealSubTab === 'dates'
                  ? 'bg-blue-700 text-white'
                  : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
              }`}
            >
              Scheduled Dates
            </button>
            <button
              onClick={() => setEalSubTab('registrations')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                ealSubTab === 'registrations'
                  ? 'bg-blue-700 text-white'
                  : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
              }`}
            >
              Registrations
            </button>
            <button
              onClick={() => setEalSubTab('programs')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                ealSubTab === 'programs'
                  ? 'bg-blue-700 text-white'
                  : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
              }`}
            >
              Programs & Pricing
            </button>
          </div>
          {ealSubTab === 'dates' && <ProgramDatesEditor onClose={() => {}} embedded excludeSlugs={['no-reins']} />}
          {ealSubTab === 'registrations' && <ProgramEnrollmentsEditor embedded />}
          {ealSubTab === 'programs' && <ProgramsEditor embedded />}
        </div>
      )}
    </div>
  );
};

export default function AdminPage() {
  const [horses, setHorses] = useState<HorseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHorse, setEditingHorse] = useState<HorseData | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [error, setError] = useState<string | null>(null);
  
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  
  // Password change modal
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  
  // Inquiries panel
  const [showInquiries, setShowInquiries] = useState(false);

  // Mobile 'More' bottom sheet
  const [showMoreSheet, setShowMoreSheet] = useState(false);
  const [unreadInquiriesCount, setUnreadInquiriesCount] = useState(0);

  // Admin sections (sidebar navigation; 'groundwork'/'summercamp' are unified under 'programs')
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Gallery state
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [deleteGalleryConfirm, setDeleteGalleryConfirm] = useState<string | null>(null);
  const [draggedGalleryItem, setDraggedGalleryItem] = useState<string | null>(null);

  // Volunteer content state
  const [volunteerContent, setVolunteerContent] = useState<VolunteerContent[]>([]);
  const [loadingVolunteer, setLoadingVolunteer] = useState(true);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [editingVolunteerItem, setEditingVolunteerItem] = useState<VolunteerContent | null>(null);
  const [savingVolunteer, setSavingVolunteer] = useState(false);
  const [showFieldAssignments, setShowFieldAssignments] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    const storedToken = localStorage.getItem('admin_token');
    const expiresAt = localStorage.getItem('admin_token_expires');
    
    if (storedToken && expiresAt) {
      // Check if token is expired
      if (new Date(expiresAt) > new Date()) {
        // Verify token with server
        try {
          const { data, error } = await supabase.functions.invoke('admin-auth', {
            body: { action: 'verify', token: storedToken }
          });
          
          if (data?.valid) {
            setAdminToken(storedToken);
            setIsAuthenticated(true);
          } else {
            // Token invalid, clear storage
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_token_expires');
          }
        } catch (err) {
          console.error('Token verification error:', err);
          localStorage.removeItem('admin_token');
          localStorage.removeItem('admin_token_expires');
        }
      } else {
        // Token expired, clear storage
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_token_expires');
      }
    }
    setAuthLoading(false);
  };

  const handleLoginSuccess = (token: string) => {
    setAdminToken(token);
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      if (adminToken) {
        await supabase.functions.invoke('admin-auth', {
          body: { action: 'logout', token: adminToken }
        });
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
    
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_token_expires');
    setAdminToken(null);
    setIsAuthenticated(false);
  };

  const fetchHorses = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('horses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setHorses(data || []);
    } catch (err: any) {
      console.error('Error fetching horses:', err);
      setError('Failed to load horses');
    } finally {
      setLoading(false);
    }
  };

  // Fetch inquiries count
  const fetchUnreadCount = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_inquiries')
        .select('id')
        .eq('status', 'unread');

      if (error) throw error;
      setUnreadInquiriesCount(data?.length || 0);
    } catch (err) {
      console.error('Error fetching unread count:', err);
    }
  };

  // Fetch gallery items
  const fetchGallery = async () => {
    setLoadingGallery(true);
    try {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setGalleryItems(data || []);
    } catch (err: any) {
      console.error('Error fetching gallery:', err);
      setError('Failed to load gallery');
    } finally {
      setLoadingGallery(false);
    }
  };

  // Fetch volunteer content
  const fetchVolunteerContent = async () => {
    setLoadingVolunteer(true);
    try {
      const { data, error } = await supabase
        .from('volunteer_content')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setVolunteerContent(data || []);
    } catch (err: any) {
      console.error('Error fetching volunteer content:', err);
    } finally {
      setLoadingVolunteer(false);
    }
  };

  // Save volunteer content
  const handleSaveVolunteerContent = async (item: VolunteerContent) => {
    setSavingVolunteer(true);
    try {
      const { error } = await supabase
        .from('volunteer_content')
        .update({
          title: item.title,
          content: item.content,
          is_visible: item.is_visible,
          updated_at: new Date().toISOString()
        })
        .eq('id', item.id);

      if (error) throw error;

      await fetchVolunteerContent();
      setShowVolunteerForm(false);
      setEditingVolunteerItem(null);
    } catch (err: any) {
      console.error('Error saving volunteer content:', err);
      setError('Failed to save volunteer content');
    } finally {
      setSavingVolunteer(false);
    }
  };

  useEffect(() => {
    fetchHorses();
    fetchGallery();
    fetchUnreadCount();
    fetchVolunteerContent();
  }, []);


  const handleSaveHorse = async (horseData: HorseData) => {
    if (horseData.id) {
      // Update existing horse
      const { error } = await supabase
        .from('horses')
        .update({
          name: horseData.name,
          age: horseData.age,
          breed: horseData.breed,
          gender: horseData.gender,
          height: horseData.height,
          price: horseData.price,
          temperament: horseData.temperament,
          experience_level: horseData.experience_level,
          training_status: horseData.training_status,
          story: horseData.story,
          photos: horseData.photos,
          videos: horseData.videos,
          status: horseData.status,
          show_in_listing: horseData.show_in_listing,
          featured: horseData.featured,
          updated_at: new Date().toISOString()
        })
        .eq('id', horseData.id);

      if (error) throw error;
    } else {
      // Create new horse
      const { error } = await supabase
        .from('horses')
        .insert({
          name: horseData.name,
          age: horseData.age,
          breed: horseData.breed,
          gender: horseData.gender,
          height: horseData.height,
          price: horseData.price,
          temperament: horseData.temperament,
          experience_level: horseData.experience_level,
          training_status: horseData.training_status,
          story: horseData.story,
          photos: horseData.photos,
          videos: horseData.videos,
          status: horseData.status,
          show_in_listing: horseData.show_in_listing,
          featured: horseData.featured
        });

      if (error) throw error;
    }

    setShowForm(false);
    setEditingHorse(null);
    fetchHorses();
  };


  const handleDeleteHorse = async (id: string) => {
    try {
      const { error } = await supabase
        .from('horses')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setDeleteConfirm(null);
      fetchHorses();
    } catch (err: any) {
      console.error('Error deleting horse:', err);
      setError('Failed to delete horse');
    }
  };

  const toggleVisibility = async (horse: HorseData) => {
    try {
      const { error } = await supabase
        .from('horses')
        .update({ show_in_listing: !horse.show_in_listing })
        .eq('id', horse.id);

      if (error) throw error;
      fetchHorses();
    } catch (err: any) {
      console.error('Error updating visibility:', err);
    }
  };

  // Gallery CRUD functions
  const handleSaveGalleryItem = async (itemData: GalleryItem) => {
    if (itemData.id) {
      // Update existing item
      const { error } = await supabase
        .from('gallery')
        .update({
          title: itemData.title,
          description: itemData.description,
          media_type: itemData.media_type,
          media_url: itemData.media_url,
          sort_order: itemData.sort_order,
          show_in_gallery: itemData.show_in_gallery,
          updated_at: new Date().toISOString()
        })
        .eq('id', itemData.id);

      if (error) throw error;
    } else {
      // Create new item
      const { error } = await supabase
        .from('gallery')
        .insert({
          title: itemData.title,
          description: itemData.description,
          media_type: itemData.media_type,
          media_url: itemData.media_url,
          sort_order: itemData.sort_order,
          show_in_gallery: itemData.show_in_gallery
        });

      if (error) throw error;
    }

    setShowGalleryForm(false);
    setEditingGalleryItem(null);
    fetchGallery();
  };

  const handleDeleteGalleryItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('gallery')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setDeleteGalleryConfirm(null);
      fetchGallery();
    } catch (err: any) {
      console.error('Error deleting gallery item:', err);
      setError('Failed to delete gallery item');
    }
  };

  const toggleGalleryVisibility = async (item: GalleryItem) => {
    try {
      const { error } = await supabase
        .from('gallery')
        .update({ show_in_gallery: !item.show_in_gallery })
        .eq('id', item.id);

      if (error) throw error;
      fetchGallery();
    } catch (err: any) {
      console.error('Error updating visibility:', err);
    }
  };

  // Gallery drag and drop handlers
  const handleGalleryDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedGalleryItem(itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleGalleryDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleGalleryDrop = async (e: React.DragEvent, targetId: string) => {
    e.preventDefault();

    if (!draggedGalleryItem || draggedGalleryItem === targetId) {
      setDraggedGalleryItem(null);
      return;
    }

    // Find indices
    const draggedIndex = galleryItems.findIndex(item => item.id === draggedGalleryItem);
    const targetIndex = galleryItems.findIndex(item => item.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) {
      setDraggedGalleryItem(null);
      return;
    }

    // Reorder items locally
    const newItems = [...galleryItems];
    const [draggedItem] = newItems.splice(draggedIndex, 1);
    newItems.splice(targetIndex, 0, draggedItem);

    // Update local state immediately for responsiveness
    setGalleryItems(newItems);
    setDraggedGalleryItem(null);

    // Update sort_order in database for all items
    try {
      const updates = newItems.map((item, index) =>
        supabase
          .from('gallery')
          .update({ sort_order: index })
          .eq('id', item.id)
      );
      await Promise.all(updates);
    } catch (err) {
      console.error('Error updating sort order:', err);
      // Refetch to restore correct order if update failed
      fetchGallery();
    }
  };

  const handleGalleryDragEnd = () => {
    setDraggedGalleryItem(null);
  };

  const updateStatus = async (horse: HorseData, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('horses')
        .update({ status: newStatus })
        .eq('id', horse.id);

      if (error) throw error;
      fetchHorses();
    } catch (err: any) {
      console.error('Error updating status:', err);
    }
  };

  const filteredHorses = horses.filter(horse => {
    const matchesSearch = horse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      horse.breed.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || horse.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-700 text-green-100';
      case 'pending':
        return 'bg-yellow-700 text-yellow-100';
      case 'sold':
        return 'bg-stone-700 text-stone-300';
      default:
        return 'bg-stone-700 text-stone-300';
    }
  };

  // Derived counts for the Overview dashboard and nav badges
  const availableHorses = horses.filter(h => h.status === 'available').length;
  const hiddenHorses = horses.filter(h => !h.show_in_listing).length;
  const liveGalleryItems = galleryItems.filter(i => i.show_in_gallery).length;
  const hiddenGalleryItems = galleryItems.filter(i => !i.show_in_gallery).length;
  const hiddenVolunteerSections = volunteerContent.filter(i => !i.is_visible).length;
  const needsAttentionCount =
    (unreadInquiriesCount > 0 ? 1 : 0) +
    (hiddenHorses > 0 ? 1 : 0) +
    (hiddenGalleryItems > 0 ? 1 : 0) +
    (hiddenVolunteerSections > 0 ? 1 : 0);

  // Sidebar navigation button (desktop)
  const NavButton = ({ tab, icon, label, badge }: { tab: AdminTab; icon: React.ReactNode; label: string; badge?: number }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        activeTab === tab
          ? 'bg-red-700 text-white'
          : 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
      }`}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${
          activeTab === tab ? 'bg-black/30 text-white' : 'bg-red-600 text-white'
        }`}>
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </button>
  );

  const navGroupLabel = (text: string) => (
    <p className="px-3 pb-1 pt-4 text-[11px] font-bold uppercase tracking-widest text-stone-600">{text}</p>
  );

  // Show loading state while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-red-500 mx-auto mb-4" size={40} />
          <p className="text-stone-400">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 border-b border-stone-700 z-20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center">
            <Link
              href="/"
              className="p-2 hover:bg-stone-800 rounded-lg transition-colors flex items-center gap-2 text-stone-400 hover:text-stone-200"
            >
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
          </div>
        </div>
        <AdminLogin onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  // Show inquiries panel if open
  if (showInquiries) {
    return (
      <InquiriesPanel onClose={() => { setShowInquiries(false); fetchUnreadCount(); }} />
    );
  }

  return (
    <div className="min-h-screen bg-black text-stone-200 md:flex">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-stone-800 bg-stone-950 md:flex">
        <div className="border-b border-stone-800 px-5 py-5">
          <div className="text-xl font-black tracking-wide text-stone-100">
            DE<span className="text-red-600">CODE</span>
          </div>
          <div className="mt-0.5 text-xs text-stone-500">Horsemanship &middot; Admin</div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <NavButton tab="overview" icon={<LayoutDashboard size={18} />} label="Overview" />
          {navGroupLabel('Content')}
          <NavButton tab="horses" icon={<Tag size={18} />} label="Horses" badge={horses.length} />
          <NavButton tab="gallery" icon={<Image size={18} />} label="Gallery" badge={galleryItems.length} />
          {navGroupLabel('Programs & Dates')}
          <NavButton tab="programs" icon={<Sparkles size={18} />} label="Programs" />
          <NavButton tab="calendar" icon={<Calendar size={18} />} label="Calendar" />
          {navGroupLabel('People')}
          <NavButton tab="volunteers" icon={<Users size={18} />} label="Volunteers" />
          <button
            onClick={() => setShowInquiries(true)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-100"
          >
            <MessageSquare size={18} />
            <span className="flex-1 text-left">Inquiries</span>
            {unreadInquiriesCount > 0 && (
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                {unreadInquiriesCount > 99 ? '99+' : unreadInquiriesCount}
              </span>
            )}
          </button>
        </nav>

        <div className="space-y-1 border-t border-stone-800 p-3">
          <button
            onClick={() => setShowPasswordChange(true)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-100"
          >
            <Key size={18} />
            <span className="flex-1 text-left">Change Password</span>
          </button>
          <Link
            href="/"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-100"
          >
            <ArrowLeft size={18} />
            <span className="flex-1 text-left">Back to Site</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-stone-800"
          >
            <LogOut size={18} />
            <span className="flex-1 text-left">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main column */}
      <main className="min-w-0 flex-1">
        {/* Mobile Header */}
        <div className="sticky top-0 z-30 border-b border-stone-800 bg-stone-950/95 backdrop-blur md:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="text-lg font-black leading-none tracking-wide text-stone-100">
                DE<span className="text-red-600">CODE</span>
              </div>
              <div className="mt-1 text-[11px] leading-none text-stone-500">Horsemanship &middot; Admin</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowInquiries(true)}
                className="relative rounded-lg p-2.5 text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-200"
                title="View Inquiries"
              >
                <MessageSquare size={20} />
                {unreadInquiriesCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">
                    {unreadInquiriesCount > 9 ? '9+' : unreadInquiriesCount}
                  </span>
                )}
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                  className="rounded-lg p-2.5 text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-200"
                  title="Settings"
                >
                  <Settings size={20} />
                </button>
                {showSettingsMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowSettingsMenu(false)} />
                    <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-lg border border-stone-700 bg-stone-800 shadow-xl">
                      <button
                        onClick={() => { setShowPasswordChange(true); setShowSettingsMenu(false); }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-stone-200 transition-colors hover:bg-stone-700"
                      >
                        <Key size={18} className="text-stone-400" />
                        Change Password
                      </button>
                      <div className="border-t border-stone-700" />
                      <Link
                        href="/"
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-stone-200 transition-colors hover:bg-stone-700"
                      >
                        <ArrowLeft size={18} className="text-stone-400" />
                        Back to Site
                      </Link>
                      <div className="border-t border-stone-700" />
                      <button
                        onClick={() => { handleLogout(); setShowSettingsMenu(false); }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-400 transition-colors hover:bg-stone-700"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="mx-auto w-full max-w-6xl px-4 py-6 pb-28 md:px-8 md:pb-10">
        {/* Overview Tab Content */}
        {activeTab === 'overview' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-100">Overview</h2>
              <p className="text-sm text-stone-500">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} &middot; Here&rsquo;s what&rsquo;s happening at the farm.
              </p>
            </div>

            {/* Stat Cards */}
            <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <button
                onClick={() => setShowInquiries(true)}
                className="rounded-xl border border-stone-800 bg-stone-900/50 p-4 text-left transition-colors hover:border-red-800"
              >
                <div className="mb-2 flex items-center gap-2 text-stone-500">
                  <MessageSquare size={16} />
                  <span className="text-sm">Unread inquiries</span>
                </div>
                <div className="text-3xl font-bold text-red-500">{unreadInquiriesCount}</div>
                <div className="mt-1 text-sm text-stone-500">Tap to open the inbox</div>
              </button>
              <button
                onClick={() => setActiveTab('horses')}
                className="rounded-xl border border-stone-800 bg-stone-900/50 p-4 text-left transition-colors hover:border-stone-600"
              >
                <div className="mb-2 flex items-center gap-2 text-stone-500">
                  <Tag size={16} />
                  <span className="text-sm">Horses available</span>
                </div>
                <div className="text-3xl font-bold text-green-500">{availableHorses}</div>
                <div className="mt-1 text-sm text-stone-500">of {horses.length} in the panel</div>
              </button>
              <button
                onClick={() => setActiveTab('gallery')}
                className="rounded-xl border border-stone-800 bg-stone-900/50 p-4 text-left transition-colors hover:border-stone-600"
              >
                <div className="mb-2 flex items-center gap-2 text-stone-500">
                  <Image size={16} />
                  <span className="text-sm">Gallery items live</span>
                </div>
                <div className="text-3xl font-bold text-stone-100">{liveGalleryItems}</div>
                <div className="mt-1 text-sm text-stone-500">of {galleryItems.length} total</div>
              </button>
              <button
                onClick={() => setActiveTab('volunteers')}
                className="rounded-xl border border-stone-800 bg-stone-900/50 p-4 text-left transition-colors hover:border-stone-600"
              >
                <div className="mb-2 flex items-center gap-2 text-stone-500">
                  <FileText size={16} />
                  <span className="text-sm">Volunteer sections</span>
                </div>
                <div className="text-3xl font-bold text-stone-100">
                  {volunteerContent.filter(i => i.is_visible).length}
                  <span className="text-lg text-stone-500"> / {volunteerContent.length}</span>
                </div>
                <div className="mt-1 text-sm text-stone-500">visible in the portal</div>
              </button>
            </div>

            {/* Needs Attention */}
            <div className="mb-6 rounded-xl border border-stone-800 bg-stone-900/50 p-4">
              <h3 className="mb-3 font-semibold text-stone-100">Needs attention</h3>
              {needsAttentionCount === 0 ? (
                <p className="text-sm text-stone-400">All clear — no unread inquiries and nothing hidden.</p>
              ) : (
                <div className="space-y-2">
                  {unreadInquiriesCount > 0 && (
                    <button
                      onClick={() => setShowInquiries(true)}
                      className="flex w-full items-center justify-between rounded-lg bg-stone-800/60 px-4 py-3 text-left transition-colors hover:bg-stone-800"
                    >
                      <span className="text-sm text-stone-200">
                        <strong className="text-red-400">{unreadInquiriesCount}</strong> unread {unreadInquiriesCount === 1 ? 'inquiry' : 'inquiries'}
                      </span>
                      <span className="text-sm font-medium text-red-400">Open inbox</span>
                    </button>
                  )}
                  {hiddenHorses > 0 && (
                    <button
                      onClick={() => setActiveTab('horses')}
                      className="flex w-full items-center justify-between rounded-lg bg-stone-800/60 px-4 py-3 text-left transition-colors hover:bg-stone-800"
                    >
                      <span className="text-sm text-stone-200">
                        <strong className="text-yellow-400">{hiddenHorses}</strong> {hiddenHorses === 1 ? 'horse' : 'horses'} hidden from the listing
                      </span>
                      <span className="text-sm font-medium text-stone-300">Review</span>
                    </button>
                  )}
                  {hiddenGalleryItems > 0 && (
                    <button
                      onClick={() => setActiveTab('gallery')}
                      className="flex w-full items-center justify-between rounded-lg bg-stone-800/60 px-4 py-3 text-left transition-colors hover:bg-stone-800"
                    >
                      <span className="text-sm text-stone-200">
                        <strong className="text-yellow-400">{hiddenGalleryItems}</strong> gallery {hiddenGalleryItems === 1 ? 'item' : 'items'} hidden
                      </span>
                      <span className="text-sm font-medium text-stone-300">Review</span>
                    </button>
                  )}
                  {hiddenVolunteerSections > 0 && (
                    <button
                      onClick={() => setActiveTab('volunteers')}
                      className="flex w-full items-center justify-between rounded-lg bg-stone-800/60 px-4 py-3 text-left transition-colors hover:bg-stone-800"
                    >
                      <span className="text-sm text-stone-200">
                        <strong className="text-yellow-400">{hiddenVolunteerSections}</strong> volunteer {hiddenVolunteerSections === 1 ? 'section' : 'sections'} hidden
                      </span>
                      <span className="text-sm font-medium text-stone-300">Review</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <button
                onClick={() => { setActiveTab('horses'); setEditingHorse(null); setShowForm(true); }}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3.5 font-semibold text-white transition-colors hover:bg-red-600"
              >
                <Plus size={18} /> Add Horse
              </button>
              <button
                onClick={() => { setActiveTab('gallery'); setEditingGalleryItem(null); setShowGalleryForm(true); }}
                className="flex items-center justify-center gap-2 rounded-xl bg-stone-800 px-4 py-3.5 font-semibold text-stone-100 transition-colors hover:bg-stone-700"
              >
                <Plus size={18} /> Add to Gallery
              </button>
              <button
                onClick={() => setActiveTab('calendar')}
                className="flex items-center justify-center gap-2 rounded-xl bg-stone-800 px-4 py-3.5 font-semibold text-stone-100 transition-colors hover:bg-stone-700"
              >
                <Calendar size={18} /> View Calendar
              </button>
              <button
                onClick={() => { setActiveTab('volunteers'); setShowFieldAssignments(true); }}
                className="flex items-center justify-center gap-2 rounded-xl bg-stone-800 px-4 py-3.5 font-semibold text-stone-100 transition-colors hover:bg-stone-700"
              >
                <Fence size={18} /> Field Assignments
              </button>
            </div>

            {/* Horses at a glance */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-stone-100">Horses at a glance</h3>
                <button onClick={() => setActiveTab('horses')} className="text-sm font-medium text-red-400 hover:text-red-300">
                  See all
                </button>
              </div>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="animate-spin text-red-500" size={28} />
                </div>
              ) : horses.length === 0 ? (
                <p className="text-sm text-stone-500">No horses added yet.</p>
              ) : (
                <div className="divide-y divide-stone-800">
                  {horses.slice(0, 5).map((horse) => (
                    <button
                      key={horse.id}
                      onClick={() => setActiveTab('horses')}
                      className="flex w-full items-center gap-3 py-3 text-left"
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-stone-800">
                        {horse.photos && horse.photos.length > 0 ? (
                          <img src={horse.photos[0]} alt={horse.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] text-stone-600">No Photo</div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-stone-100">{horse.name}</div>
                        <div className="truncate text-sm text-stone-500">{horse.breed} &middot; {formatPrice(horse.price)}</div>
                      </div>
                      <span className={`rounded px-2 py-1 text-xs capitalize ${getStatusBadge(horse.status)}`}>
                        {horse.status}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Horses Tab Content */}
        {activeTab === 'horses' && (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-stone-100">Horses</h2>
                <p className="text-sm text-stone-500">Horses in the panel and on the public listing.</p>
              </div>
              <button
                onClick={() => { setEditingHorse(null); setShowForm(true); }}
                className="flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-red-600"
              >
                <Plus size={18} /> Add Horse
              </button>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-stone-100">{horses.length}</div>
            <div className="text-stone-500 text-sm">Total Horses</div>
          </div>
          <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-500">
              {horses.filter(h => h.status === 'available').length}
            </div>
            <div className="text-stone-500 text-sm">Available</div>
          </div>
          <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-500">
              {horses.filter(h => h.status === 'pending').length}
            </div>
            <div className="text-stone-500 text-sm">Pending</div>
          </div>
          <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-stone-400">
              {horses.filter(h => h.status === 'sold').length}
            </div>
            <div className="text-stone-500 text-sm">Sold</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-500" size={20} />
            <input
              type="text"
              placeholder="Search horses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-stone-700 rounded-lg pl-10 pr-4 py-2 text-stone-200 focus:border-red-500 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-stone-900 border border-stone-700 rounded-lg px-4 py-2 text-stone-200 focus:border-red-500 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="sold">Sold</option>
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-400 flex items-center justify-between">
            {error}
            <button onClick={() => setError(null)} className="p-1 hover:bg-red-800 rounded">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Horse List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-red-500" size={40} />
          </div>
        ) : filteredHorses.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-stone-500 mb-4">
              {horses.length === 0 ? 'No horses added yet' : 'No horses match your filters'}
            </div>
            {horses.length === 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-3 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
              >
                Add Your First Horse
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHorses.map((horse) => (
              <div
                key={horse.id}
                className="bg-stone-900/50 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition-colors"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Photo */}
                  <div className="w-full md:w-32 h-32 bg-stone-800 rounded-lg overflow-hidden flex-shrink-0">
                    {horse.photos && horse.photos.length > 0 ? (
                      <img
                        src={horse.photos[0]}
                        alt={horse.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-600">
                        No Photo
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h3 className="text-lg font-bold text-stone-100">{horse.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded capitalize ${getStatusBadge(horse.status)}`}>
                        {horse.status}
                      </span>
                      {!horse.show_in_listing && (
                        <span className="text-xs px-2 py-1 rounded bg-stone-800 text-stone-400">
                          Hidden
                        </span>
                      )}
                      {horse.featured && (
                        <span className="text-xs px-2 py-1 rounded bg-red-900 text-red-300">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-stone-400 text-sm mb-2">
                      {horse.age} yr old {horse.gender} • {horse.breed} • {horse.height}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="text-xs bg-stone-800 px-2 py-1 rounded text-stone-300">
                        {horse.temperament}
                      </span>
                      <span className="text-xs bg-stone-800 px-2 py-1 rounded text-stone-300">
                        {horse.experience_level} Riders
                      </span>
                      <span className="text-xs bg-stone-800 px-2 py-1 rounded text-stone-300">
                        {horse.training_status}
                      </span>
                    </div>
                    <p className="text-red-500 font-bold">{formatPrice(horse.price)}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex md:flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => toggleVisibility(horse)}
                      className={`p-2 rounded-lg transition-colors ${
                        horse.show_in_listing
                          ? 'bg-green-900/30 text-green-500 hover:bg-green-900/50'
                          : 'bg-stone-800 text-stone-500 hover:bg-stone-700'
                      }`}
                      title={horse.show_in_listing ? 'Hide from listing' : 'Show in listing'}
                    >
                      {horse.show_in_listing ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    <button
                      onClick={() => { setEditingHorse(horse); setShowForm(true); }}
                      className="p-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(horse.id!)}
                      className="p-2 bg-red-900/30 hover:bg-red-900/50 text-red-500 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Quick Status Change */}
                <div className="mt-4 pt-4 border-t border-stone-800 flex flex-wrap gap-2">
                  <span className="text-stone-500 text-sm mr-2">Quick status:</span>
                  {['available', 'pending', 'sold'].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(horse, status)}
                      className={`text-xs px-3 py-1 rounded capitalize transition-colors ${
                        horse.status === status
                          ? getStatusBadge(status)
                          : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
          </>
        )}

        {/* Gallery Tab Content */}
        {activeTab === 'gallery' && (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-stone-100">Gallery</h2>
                <p className="text-sm text-stone-500">Photos and videos on the public gallery. Drag to reorder.</p>
              </div>
              <button
                onClick={() => { setEditingGalleryItem(null); setShowGalleryForm(true); }}
                className="flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-red-600"
              >
                <Plus size={18} /> Add to Gallery
              </button>
            </div>
            {/* Gallery Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-stone-100">{galleryItems.length}</div>
                <div className="text-stone-500 text-sm">Total Items</div>
              </div>
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-500">
                  {galleryItems.filter(i => i.media_type === 'photo').length}
                </div>
                <div className="text-stone-500 text-sm">Photos</div>
              </div>
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-500">
                  {galleryItems.filter(i => i.media_type === 'video').length}
                </div>
                <div className="text-stone-500 text-sm">Videos</div>
              </div>
            </div>

            {/* Gallery Grid */}
            {loadingGallery ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="animate-spin text-red-500" size={40} />
              </div>
            ) : galleryItems.length === 0 ? (
              <div className="text-center py-20">
                <Image size={48} className="mx-auto mb-4 text-stone-600" />
                <div className="text-stone-500 mb-4">No gallery items yet</div>
                <button
                  onClick={() => setShowGalleryForm(true)}
                  className="px-6 py-3 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Add Your First Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleryItems.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleGalleryDragStart(e, item.id!)}
                    onDragOver={handleGalleryDragOver}
                    onDrop={(e) => handleGalleryDrop(e, item.id!)}
                    onDragEnd={handleGalleryDragEnd}
                    className={`bg-stone-900/50 border rounded-lg overflow-hidden transition-all group cursor-move ${
                      draggedGalleryItem === item.id
                        ? 'border-red-500 opacity-50'
                        : 'border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    {/* Media Preview */}
                    <div className="aspect-video relative bg-stone-800">
                      {item.media_type === 'photo' ? (
                        <img
                          src={item.media_url}
                          alt={item.title || 'Gallery item'}
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-stone-800">
                          <Play size={32} className="text-stone-500" />
                        </div>
                      )}

                      {/* Drag handle */}
                      <div className="absolute top-2 right-2 p-1.5 bg-black/60 rounded text-stone-400 hover:text-white transition-colors">
                        <GripVertical size={16} />
                      </div>

                      {/* Media type badge */}
                      <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 rounded text-xs flex items-center gap-1">
                        {item.media_type === 'video' ? (
                          <>
                            <Video size={12} />
                            Video
                          </>
                        ) : (
                          <>
                            <Image size={12} />
                            Photo
                          </>
                        )}
                      </div>

                      {/* Visibility badge */}
                      {!item.show_in_gallery && (
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-yellow-900/80 text-yellow-400 rounded text-xs">
                          Hidden
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-3">
                      <p className="text-stone-200 font-medium truncate">
                        {item.title || 'Untitled'}
                      </p>
                      {item.description && (
                        <p className="text-stone-500 text-sm truncate">{item.description}</p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="px-3 pb-3 flex gap-2">
                      <button
                        onClick={() => toggleGalleryVisibility(item)}
                        className={`flex-1 p-2 rounded-lg transition-colors flex items-center justify-center gap-1 text-sm ${
                          item.show_in_gallery
                            ? 'bg-green-900/30 text-green-500 hover:bg-green-900/50'
                            : 'bg-stone-800 text-stone-500 hover:bg-stone-700'
                        }`}
                        title={item.show_in_gallery ? 'Hide' : 'Show'}
                      >
                        {item.show_in_gallery ? <Eye size={16} /> : <EyeOff size={16} />}
                      </button>
                      <button
                        onClick={() => { setEditingGalleryItem(item); setShowGalleryForm(true); }}
                        className="flex-1 p-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors flex items-center justify-center"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteGalleryConfirm(item.id!)}
                        className="flex-1 p-2 bg-red-900/30 hover:bg-red-900/50 text-red-500 rounded-lg transition-colors flex items-center justify-center"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Volunteers Tab Content */}
        {activeTab === 'volunteers' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-100">Volunteers</h2>
              <p className="text-sm text-stone-500">Volunteer portal sections and field assignments.</p>
            </div>
            {/* Volunteer Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-stone-100">{volunteerContent.length}</div>
                <div className="text-stone-500 text-sm">Total Sections</div>
              </div>
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-500">
                  {volunteerContent.filter(i => i.is_visible).length}
                </div>
                <div className="text-stone-500 text-sm">Visible</div>
              </div>
              <div className="bg-stone-900/50 border border-stone-800 rounded-lg p-4">
                <div className="text-2xl font-bold text-yellow-500">
                  {volunteerContent.filter(i => !i.is_visible).length}
                </div>
                <div className="text-stone-500 text-sm">Hidden</div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-green-900/20 border border-green-800/50 rounded-lg p-4 mb-6">
              <p className="text-green-400 text-sm">
                <strong>Volunteer Portal:</strong> Volunteers can access these resources by clicking "Volunteer Portal" in the footer and entering the volunteer password.
              </p>
            </div>

            {/* Field Assignments Button */}
            <button
              onClick={() => setShowFieldAssignments(true)}
              className="w-full mb-6 p-4 bg-stone-900/50 border border-stone-800 hover:border-green-700 rounded-lg transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-900/30 rounded-lg">
                  <Fence size={20} className="text-green-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-stone-100">Field Assignments</h3>
                  <p className="text-sm text-stone-500">Manage which horses are in which fields</p>
                </div>
              </div>
              <Edit2 size={18} className="text-stone-500 group-hover:text-green-500 transition-colors" />
            </button>

            {/* Volunteer Content List */}
            {loadingVolunteer ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="animate-spin text-green-500" size={40} />
              </div>
            ) : (
              <div className="space-y-4">
                {volunteerContent.map((item) => {
                  const icons: Record<string, React.ReactNode> = {
                    property_map: <MapPin size={20} className="text-green-500" />,
                    procedures: <FileText size={20} className="text-blue-500" />,
                    feed_charts: <Utensils size={20} className="text-orange-500" />,
                    calendar: <Calendar size={20} className="text-purple-500" />,
                  };

                  return (
                    <div
                      key={item.id}
                      className="bg-stone-900/50 border border-stone-800 rounded-lg p-4 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-stone-800 rounded-lg">
                          {icons[item.section_key] || <FileText size={20} />}
                        </div>
                        <div>
                          <h3 className="font-semibold text-stone-100">{item.title}</h3>
                          <p className="text-sm text-stone-500">
                            {item.content_type === 'embed' ? 'Embed URL' : 'Rich Text'} •
                            {item.is_visible ? (
                              <span className="text-green-500 ml-1">Visible</span>
                            ) : (
                              <span className="text-yellow-500 ml-1">Hidden</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={async () => {
                            const { error } = await supabase
                              .from('volunteer_content')
                              .update({ is_visible: !item.is_visible })
                              .eq('id', item.id);
                            if (!error) fetchVolunteerContent();
                          }}
                          className={`p-2 rounded-lg transition-colors ${
                            item.is_visible
                              ? 'bg-green-900/30 hover:bg-green-900/50 text-green-500'
                              : 'bg-yellow-900/30 hover:bg-yellow-900/50 text-yellow-500'
                          }`}
                          title={item.is_visible ? 'Hide section' : 'Show section'}
                        >
                          {item.is_visible ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                        <button
                          onClick={() => {
                            setEditingVolunteerItem(item);
                            setShowVolunteerForm(true);
                          }}
                          className="p-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors"
                          title="Edit content"
                        >
                          <Edit2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Programs Tab Content (unified: Groundwork, Dust & Leather, Summer Camp, Workshops) */}
        {activeTab === 'programs' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-100">Programs</h2>
              <p className="text-sm text-stone-500">Session dates, registrations, and programs &amp; pricing.</p>
            </div>
            <UnifiedProgramsTab />
          </>
        )}

        {/* Calendar Tab Content */}
        {activeTab === 'calendar' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-100">Calendar</h2>
              <p className="text-sm text-stone-500">Every program date in one place.</p>
            </div>
            <ProgramCalendar />
          </>
        )}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-800 bg-stone-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <div className="grid grid-cols-5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${activeTab === 'overview' ? 'text-red-500' : 'text-stone-400'}`}
          >
            <LayoutDashboard size={20} /> Overview
          </button>
          <button
            onClick={() => setActiveTab('horses')}
            className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${activeTab === 'horses' ? 'text-red-500' : 'text-stone-400'}`}
          >
            <Tag size={20} /> Horses
          </button>
          <button
            onClick={() => setActiveTab('programs')}
            className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${activeTab === 'programs' ? 'text-red-500' : 'text-stone-400'}`}
          >
            <Calendar size={20} /> Programs
          </button>
          <button
            onClick={() => setShowInquiries(true)}
            className="relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-stone-400"
          >
            <span className="relative">
              <MessageSquare size={20} />
              {unreadInquiriesCount > 0 && (
                <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                  {unreadInquiriesCount > 9 ? '9+' : unreadInquiriesCount}
                </span>
              )}
            </span>
            Inquiries
          </button>
          <button
            onClick={() => setShowMoreSheet(true)}
            className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${['gallery', 'volunteers', 'calendar'].includes(activeTab) ? 'text-red-500' : 'text-stone-400'}`}
          >
            <MoreHorizontal size={20} /> More
          </button>
        </div>
      </nav>

      {/* Mobile More Sheet */}
      {showMoreSheet && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setShowMoreSheet(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-stone-700 bg-stone-900 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-stone-100">More</h3>
              <button
                onClick={() => setShowMoreSheet(false)}
                className="rounded-lg p-2 text-stone-400 hover:bg-stone-800"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
            {([
              { tab: 'gallery' as AdminTab, icon: <Image size={18} />, label: 'Gallery' },
              { tab: 'volunteers' as AdminTab, icon: <Users size={18} />, label: 'Volunteers' },
              { tab: 'calendar' as AdminTab, icon: <Calendar size={18} />, label: 'Calendar' },
            ]).map((item) => (
              <button
                key={item.tab}
                onClick={() => { setActiveTab(item.tab); setShowMoreSheet(false); }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                  activeTab === item.tab ? 'bg-red-700 text-white' : 'text-stone-200 hover:bg-stone-800'
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
            <div className="my-2 border-t border-stone-700" />
            <button
              onClick={() => { setShowMoreSheet(false); setShowPasswordChange(true); }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-stone-200 hover:bg-stone-800"
            >
              <Key size={18} /> Settings &middot; Change Password
            </button>
            <Link
              href="/"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-stone-200 hover:bg-stone-800"
            >
              <ArrowLeft size={18} /> Back to Site
            </Link>
            <button
              onClick={() => { setShowMoreSheet(false); handleLogout(); }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 hover:bg-stone-800"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      )}

      {/* Horse Form Modal */}
      {showForm && (
        <HorseForm
          horse={editingHorse}
          onSave={handleSaveHorse}
          onCancel={() => { setShowForm(false); setEditingHorse(null); }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 rounded-xl p-6 max-w-md w-full border border-stone-700">
            <h3 className="text-xl font-bold text-stone-100 mb-4">Delete Horse?</h3>
            <p className="text-stone-400 mb-6">
              Are you sure you want to delete this horse? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-stone-600 hover:border-stone-500 text-stone-300 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteHorse(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Gallery Form Modal */}
      {showGalleryForm && (
        <GalleryForm
          item={editingGalleryItem}
          onSave={handleSaveGalleryItem}
          onCancel={() => { setShowGalleryForm(false); setEditingGalleryItem(null); }}
        />
      )}

      {/* Gallery Delete Confirmation Modal */}
      {deleteGalleryConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 rounded-xl p-6 max-w-md w-full border border-stone-700">
            <h3 className="text-xl font-bold text-stone-100 mb-4">Delete Gallery Item?</h3>
            <p className="text-stone-400 mb-6">
              Are you sure you want to delete this gallery item? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDeleteGalleryConfirm(null)}
                className="flex-1 px-4 py-2 border border-stone-600 hover:border-stone-500 text-stone-300 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteGalleryItem(deleteGalleryConfirm)}
                className="flex-1 px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordChange && adminToken && (
        <PasswordChangeForm
          token={adminToken}
          onClose={() => setShowPasswordChange(false)}
          onSuccess={() => setShowPasswordChange(false)}
        />
      )}

      {/* Volunteer Content Form Modal */}
      {showVolunteerForm && editingVolunteerItem && (
        <VolunteerContentForm
          item={editingVolunteerItem}
          onSave={handleSaveVolunteerContent}
          onCancel={() => { setShowVolunteerForm(false); setEditingVolunteerItem(null); }}
          isSaving={savingVolunteer}
        />
      )}

      {/* Field Assignments Editor Modal */}
      {showFieldAssignments && (
        <FieldAssignmentsEditor onClose={() => setShowFieldAssignments(false)} />
      )}

    </div>
  );
}
