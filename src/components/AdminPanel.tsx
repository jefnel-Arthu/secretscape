import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock, BarChart3, Mail, Bookmark, Map, Eye, CheckCircle, Trash2, LogOut, Loader2, Activity, Camera, ThumbsUp, User
} from 'lucide-react';
import SecretScapeDashboard from './SecretScapeDashboard';
import { VisitorPhoto } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface AdminPanelProps {
  onClose: () => void;
}

interface Stats {
  pageViews: number;
  totalSpotViews: number;
  totalFavorites: number;
  totalMessages: number;
  unreadMessages: number;
  totalSpots: number;
  topSpots: { id: string; views: number }[];
  topFavs: { id: string; count: number }[];
}

interface Message {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  subject: string;
  arrivalDate: string;
  tripDuration: string;
  adults: string;
  children: string;
  budget: string;
  tripType: string;
  accommodation: string;
  transport: string;
  guide: string;
  foodPreferences: string;
  message: string;
  date: string;
  read: boolean;
}

type AdminTab = 'dashboard' | 'stats' | 'messages' | 'favorites' | 'spots' | 'photos';

/** Le contact saisit un nombre de jours, le planificateur choisit une tranche (« 5 à 7 jours »). */
const formatTripDuration = (value: string) => (/^\d+$/.test(value.trim()) ? `${value.trim()}j` : value);

/** Le budget est en FCFA ; certaines demandes plus anciennes portent déjà leur unité. */
const formatBudget = (value: string) => (/(FCFA|€|\$)/i.test(value) ? value : `${value} FCFA`);

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const { tx } = useLanguage();
  // Le token est éphémère (régénéré à chaque démarrage du serveur) : on ne le garde pas en mémoire,
  // il vit dans localStorage et le serveur en est la seule source de vérité.
  const [authed, setAuthed] = useState<boolean>(() => !!localStorage.getItem('secretscape_admin_token'));
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [stats, setStats] = useState<Stats | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [photos, setPhotos] = useState<VisitorPhoto[]>([]);

  const headers = useCallback(() => ({
    'Content-Type': 'application/json',
    'x-admin-token': localStorage.getItem('secretscape_admin_token') || '',
  }), []);

  const handleExpiredSession = useCallback(() => {
    localStorage.removeItem('secretscape_admin_token');
    setAuthed(false);
    setLoginError(tx('Session expirée : reconnectez-vous.'));
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.ok) {
        localStorage.setItem('secretscape_admin_token', data.token);
        setAuthed(true);
      } else {
        setLoginError(tx(data.error) || tx('Erreur'));
      }
    } catch {
      setLoginError(tx('Erreur de connexion'));
    }
    setLoading(false);
  };

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/stats', { headers: headers() });
      if (res.status === 401) return handleExpiredSession();
      if (res.ok) setStats(await res.json());
    } catch {}
  }, [headers, handleExpiredSession]);

  const fetchMessages = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/messages', { headers: headers() });
      if (res.status === 401) return handleExpiredSession();
      if (res.ok) setMessages((await res.json()).messages);
    } catch {}
  }, [headers, handleExpiredSession]);

  const fetchPhotos = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/photos', { headers: headers() });
      if (res.status === 401) return handleExpiredSession();
      if (res.ok) setPhotos((await res.json()).photos);
    } catch {}
  }, [headers, handleExpiredSession]);

  useEffect(() => {
    if (authed) {
      fetchStats();
      fetchMessages();
      fetchPhotos();
    }
  }, [authed, fetchStats, fetchMessages, fetchPhotos]);

  const requireAuth = async (res: Response): Promise<boolean> => {
    if (res.status === 401) {
      handleExpiredSession();
      return false;
    }
    return res.ok;
  };

  const markRead = async (id: string) => {
    const res = await fetch('/api/admin/messages/read', {
      method: 'POST', headers: headers(), body: JSON.stringify({ id }),
    });
    if (!await requireAuth(res)) return;
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
    fetchStats();
  };

  const deleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE', headers: headers() });
    if (!await requireAuth(res)) return;
    setMessages(prev => prev.filter(m => m.id !== id));
    fetchStats();
  };

  const togglePhotoApproval = async (id: string) => {
    const photo = photos.find(p => p.id === id);
    if (!photo) return;
    const res = await fetch(`/api/admin/photos/${id}`, {
      method: 'PUT', headers: headers(), body: JSON.stringify({ approved: !photo.approved }),
    });
    if (!await requireAuth(res)) return;
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, approved: !p.approved } : p));
  };

  const deletePhoto = async (id: string) => {
    const res = await fetch(`/api/admin/photos/${id}`, { method: 'DELETE', headers: headers() });
    if (!await requireAuth(res)) return;
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const logout = () => {
    localStorage.removeItem('secretscape_admin_token');
    setAuthed(false);
    onClose();
  };

  // ── Login screen ──
  if (!authed) {
    return (
      <div className="fixed inset-0 z-[800] bg-black/60 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-sm w-full p-8 shadow-2xl space-y-6">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-stone-900 text-amber-400 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="font-display font-bold text-lg text-stone-900">{tx('Espace Admin')}</h2>
            <p className="text-xs text-stone-500 mt-1">{tx('Mot de passe requis')}</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder={tx('Mot de passe')}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
          />
          {loginError && <p className="text-xs text-red-500 text-center">{tx(loginError)}</p>}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            <span>{tx('Se connecter')}</span>
          </button>
          <button onClick={onClose} className="w-full text-center text-xs text-stone-400 hover:text-stone-600">
            {tx('Annuler')}
          </button>
        </div>
      </div>
    );
  }

  const pendingPhotosCount = photos.filter(p => !p.approved).length;

  const tabs: { key: AdminTab; label: string; icon: React.ReactNode }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: <Activity className="w-4 h-4" /> },
    { key: 'stats', label: tx('Statistiques'), icon: <BarChart3 className="w-4 h-4" /> },
    { key: 'messages', label: `${tx('Messages')}${stats?.unreadMessages ? ` (${stats.unreadMessages})` : ''}`, icon: <Mail className="w-4 h-4" /> },
    { key: 'favorites', label: tx('Favoris'), icon: <Bookmark className="w-4 h-4" /> },
    { key: 'spots', label: tx('Lieux'), icon: <Map className="w-4 h-4" /> },
    { key: 'photos', label: `${tx('Photos')}${pendingPhotosCount ? ` (${pendingPhotosCount})` : ''}`, icon: <Camera className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-[800] bg-stone-100 flex flex-col overflow-auto">
      {/* Top bar */}
      <div className="bg-stone-900 text-stone-100 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-amber-400" />
          <span className="font-display font-bold text-sm">{tx('Admin Cap Bénin')}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { fetchStats(); fetchMessages(); fetchPhotos(); }} className="p-2 hover:bg-stone-800 rounded-lg text-xs text-stone-300 transition-colors">{tx('Rafraîchir')}</button>
          <button onClick={logout} className="p-2 hover:bg-stone-800 rounded-lg text-xs text-stone-300 flex items-center gap-1 transition-colors">
            <LogOut className="w-4 h-4" /> {tx('Déconnexion')}
          </button>
          <button onClick={onClose} className="p-2 hover:bg-stone-800 rounded-lg text-xs text-stone-300 transition-colors">✕</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-stone-200 px-4 flex items-center gap-1 overflow-x-auto shrink-0">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === t.key
                ? 'border-amber-500 text-amber-600'
                : 'border-transparent text-stone-400 hover:text-stone-600'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6 overflow-auto">

        {/* ── Dashboard Tab ── */}
        {activeTab === 'dashboard' && (
          <SecretScapeDashboard />
        )}

        {/* ── Stats Tab ── */}
        {activeTab === 'stats' && stats && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="font-display font-bold text-lg text-stone-900">{tx('Tableau de bord')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: tx('Visites page'), value: stats.pageViews, color: 'text-blue-600 bg-blue-50 border-blue-200' },
                { label: tx('Vues lieux'), value: stats.totalSpotViews, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
                { label: tx('Favoris ajoutés'), value: stats.totalFavorites, color: 'text-rose-600 bg-rose-50 border-rose-200' },
                { label: tx('Messages'), value: stats.totalMessages, color: 'text-amber-600 bg-amber-50 border-amber-200' },
              ].map(c => (
                <div key={c.label} className={`rounded-2xl border p-4 ${c.color}`}>
                  <p className="text-2xl font-bold">{c.value}</p>
                  <p className="text-xs mt-1 opacity-70">{c.label}</p>
                </div>
              ))}
            </div>

            {stats.topSpots.length > 0 && (
              <div className="bg-white rounded-2xl border border-stone-200 p-5">
                <h3 className="font-display font-bold text-sm text-stone-900 mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-600" /> {tx('Lieux les plus vus')}
                </h3>
                <div className="space-y-2">
                  {stats.topSpots.map(s => (
                    <div key={s.id} className="flex items-center justify-between text-xs">
                      <span className="text-stone-700 truncate max-w-[200px]">{s.id}</span>
                      <span className="font-bold text-stone-900">{s.views}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stats.topFavs.length > 0 && (
              <div className="bg-white rounded-2xl border border-stone-200 p-5">
                <h3 className="font-display font-bold text-sm text-stone-900 mb-3 flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-rose-500" /> {tx('Favoris les plus ajoutés')}
                </h3>
                <div className="space-y-2">
                  {stats.topFavs.map(s => (
                    <div key={s.id} className="flex items-center justify-between text-xs">
                      <span className="text-stone-700 truncate max-w-[200px]">{s.id}</span>
                      <span className="font-bold text-stone-900">{s.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Messages Tab ── */}
        {activeTab === 'messages' && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">{tx('Messages reçus')} ({messages.length})</h2>
            {messages.length === 0 ? (
              <p className="text-xs text-stone-400 py-10 text-center">{tx('Aucun message pour le moment.')}</p>
            ) : (
              <div className="space-y-3">
                {messages.map(msg => (
                  <div key={msg.id} className={`bg-white rounded-2xl border p-5 space-y-2 ${msg.read ? 'border-stone-200' : 'border-amber-300 bg-amber-50/30'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-stone-900">{tx(msg.name)}</span>
                          {!msg.read && <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{tx('Nouveau')}</span>}
                        </div>
                        <p className="text-xs text-stone-500 mt-0.5">
                          {tx(msg.email)}{msg.phone ? ` · ${tx(msg.phone)}` : ''}{msg.city ? ` · ${tx(msg.city)}` : ''}
                        </p>
                        <p className="text-xs text-stone-400 mt-0.5">
                          {tx(msg.subject)} · {new Date(msg.date).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {!msg.read && (
                          <button onClick={() => markRead(msg.id)} className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors" title={tx('Marquer lu')}>
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                          </button>
                        )}
                        <button onClick={() => deleteMessage(msg.id)} className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors" title={tx('Supprimer')}>
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>

                    {msg.message && (
                      <p className="text-xs text-stone-600 bg-stone-50 rounded-xl p-3 whitespace-pre-wrap">{tx(msg.message)}</p>
                    )}

                    {(msg.arrivalDate || msg.tripDuration || msg.adults || msg.children || msg.budget || msg.tripType || msg.accommodation || msg.transport || msg.guide || msg.foodPreferences) && (
                      <div className="bg-stone-50 rounded-xl p-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                        {msg.arrivalDate && <div><span className="text-stone-400">{tx('Arrivée:')}</span> <span className="font-medium">{tx(msg.arrivalDate)}</span></div>}
                        {msg.tripDuration && <div><span className="text-stone-400">{tx('Durée:')}</span> <span className="font-medium">{tx(formatTripDuration(msg.tripDuration))}</span></div>}
                        {msg.adults && <div><span className="text-stone-400">{tx('Adultes:')}</span> <span className="font-medium">{tx(msg.adults)}</span></div>}
                        {msg.children && <div><span className="text-stone-400">{tx('Enfants:')}</span> <span className="font-medium">{tx(msg.children)}</span></div>}
                        {msg.budget && <div><span className="text-stone-400">{tx('Budget:')}</span> <span className="font-medium">{tx(formatBudget(msg.budget))}</span></div>}
                        {msg.tripType && <div><span className="text-stone-400">{tx('Type:')}</span> <span className="font-medium">{tx(msg.tripType)}</span></div>}
                        {msg.accommodation && <div><span className="text-stone-400">{tx('Hébergement:')}</span> <span className="font-medium">{tx(msg.accommodation)}</span></div>}
                        {msg.transport && <div><span className="text-stone-400">{tx('Transport:')}</span> <span className="font-medium">{tx(msg.transport)}</span></div>}
                        {msg.guide && <div><span className="text-stone-400">{tx('Guide:')}</span> <span className="font-medium">{tx(msg.guide)}</span></div>}
                        {msg.foodPreferences && <div className="col-span-full"><span className="text-stone-400">{tx('Préférences:')}</span> <span className="font-medium">{tx(msg.foodPreferences)}</span></div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Favorites Tab ── */}
        {activeTab === 'favorites' && stats && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">{tx('Favoris les plus populaires')}</h2>
            {stats.topFavs.length === 0 ? (
              <p className="text-xs text-stone-400 py-10 text-center">{tx('Aucun favori enregistré.')}</p>
            ) : (
              <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50">
                      <th className="text-left px-4 py-3 font-semibold text-stone-600">{tx('ID du lieu')}</th>
                      <th className="text-right px-4 py-3 font-semibold text-stone-600">{tx('Favoris')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.topFavs.map((s, i) => (
                      <tr key={s.id} className={`border-b border-stone-100 ${i === 0 ? 'bg-amber-50' : ''}`}>
                        <td className="px-4 py-3 text-stone-700 truncate max-w-[300px]">{s.id}</td>
                        <td className="px-4 py-3 text-right font-bold text-stone-900">{s.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── Spots Tab ── */}
        {activeTab === 'spots' && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-lg text-stone-900">{tx('Gestion des lieux')}</h2>
            <p className="text-xs text-stone-500">
              {tx('Les lieux sont gérés dans')} <code className="bg-stone-100 px-1 rounded">src/data/hiddenSpots.ts</code>.{' '}
              {tx('Pour ajouter un lieu, utilisez le formulaire "Proposer un lieu" du site ou éditez le fichier directement.')}
            </p>
          </div>
        )}

        {/* ── Photos Tab ── */}
        {activeTab === 'photos' && (
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-display font-bold text-lg text-stone-900">
                {tx('Photos des visiteurs')} ({photos.length})
              </h2>
              <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full font-semibold">
                {pendingPhotosCount} {tx('en attente de validation')}
              </span>
            </div>

            {photos.length === 0 ? (
              <p className="text-xs text-stone-400 py-10 text-center">{tx('Aucune photo soumise pour le moment.')}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...photos]
                  .sort((a, b) => Number(a.approved) - Number(b.approved) || b.createdAt.localeCompare(a.createdAt))
                  .map(photo => (
                    <div key={photo.id} className={`bg-white rounded-2xl border overflow-hidden flex flex-col ${photo.approved ? 'border-stone-200' : 'border-amber-300 bg-amber-50/30'}`}>
                      <div className="relative h-44 bg-stone-100">
                        <img
                          src={photo.imageUrl}
                          alt={`${tx('Souvenir de')} ${tx(photo.visitorName)}`}
                          className="w-full h-full object-cover"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                        />
                        <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${photo.approved ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-stone-950'}`}>
                          {photo.approved ? tx('Publiée') : tx('En attente')}
                        </span>
                      </div>
                      <div className="p-3 space-y-1.5 flex-1">
                        <p className="font-bold text-sm text-stone-900 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-amber-500" />
                          {tx(photo.visitorName)}
                        </p>
                        <p className="text-xs text-stone-500">
                          {tx(photo.spotTitle || photo.spotId)}
                        </p>
                        <p className="text-[11px] text-stone-400">
                          {new Date(photo.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                        {photo.message && (
                          <p className="text-xs text-stone-600 bg-stone-50 rounded-xl p-2.5">{tx(photo.message)}</p>
                        )}
                        <div className="flex items-center gap-1.5 pt-1.5">
                          <button
                            onClick={() => togglePhotoApproval(photo.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 text-[11px] font-bold py-2 rounded-xl transition-colors ${
                              photo.approved
                                ? 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                                : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                            }`}
                          >
                            {photo.approved ? <><Eye className="w-3.5 h-3.5" /> {tx('Retirer')}</> : <><ThumbsUp className="w-3.5 h-3.5" /> {tx('Approuver')}</>}
                          </button>
                          <button
                            onClick={() => deletePhoto(photo.id)}
                            className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                            title={tx('Supprimer')}
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
