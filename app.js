
// Universal 1-Click Google Sign-In Handler
window.handleGoogleSignIn = async function() {
  const sb = window.supabaseClient || window.globalSupabase;
  const redirectTarget = window.location.origin + '/editor';
  if (sb && sb.auth) {
    try {
      const { data, error } = await sb.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectTarget
        }
      });
      if (!error) return;
      console.warn("Supabase Google Auth warning:", error);
    } catch (e) {
      console.warn("Supabase OAuth error:", e);
    }
  }
  window.location.href = '/editor';
};


/**
 * CUTSCALE MEDIA — Video Editing Agency & Creative Operations Engine
 * GanaCuts Visuals Studio
 * Dynamic Category Engine + Editor Recruitment & Roster Management
 */

// Default Categories
const DEFAULT_CATEGORIES = [
  {
    id: "cat_motion_graphics",
    name: "Motion Graphics",
    subtitle: "3D TYPOGRAPHY, VISUAL HOOKS & MOTION INFOGRAPHICS",
    aspect: "9:16",
    order: 1
  },
  {
    id: "cat_talking_head",
    name: "Talking Head",
    subtitle: "HIGH-RETENTION HORMOZI-STYLE SUBTITLES, ZOOM CUTS & STORYTELLING",
    aspect: "9:16",
    order: 2
  },
  {
    id: "cat_real_estate",
    name: "Real Estate",
    subtitle: "LUXURY VILLA TOURS, DRONE TRANSITIONS & ARCHITECTURAL PACING",
    aspect: "9:16",
    order: 3
  }
];

// Default Real Videos (GanaCuts Visuals Live Portfolio)
const DEFAULT_VIDEOS = [
  {
    id: "v_1793060167914",
    categoryId: "cat_motion_graphics",
    title: "3D MOTION GRAPHICS",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/kYpdBPpvym0?si=wWdLZBnaU7L5Kdes",
    thumbnail: ""
  },
  {
    id: "v_1793060379878",
    categoryId: "cat_motion_graphics",
    title: "3D MOTION GRAPHICS",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/3Gf_8827t7o?si=n_JygrV75BwWDtuN",
    thumbnail: ""
  },
  {
    id: "v_1793060563673",
    categoryId: "cat_talking_head",
    title: "TALKING HEAD",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/YPnq6HFbsto?si=XO0SyAK6Ov513tDK",
    thumbnail: ""
  },
  {
    id: "v_1793060598803",
    categoryId: "cat_talking_head",
    title: "TALKING HEAD",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/KtXQpmIUoMU?si=iWcetWxJMPTGImUb",
    thumbnail: ""
  },
  {
    id: "v_1793060675390",
    categoryId: "cat_real_estate",
    title: "REAL ESTATES",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/RxRiWnXKXHc?si=k4TnmpAwEqw9WTja",
    thumbnail: ""
  },
  {
    id: "v_1793060747160",
    categoryId: "cat_real_estate",
    title: "REAL ESTATE",
    duration: "0:45",
    videoUrl: "https://youtube.com/shorts/E0Ng5JR3_WM?si=RrylIgNUnqsqtY7l",
    thumbnail: ""
  }
];

// Real Applicants (Loaded dynamically from Supabase database)
// Applicants are securely loaded from database upon authenticated admin login
const DEFAULT_APPLICANTS = [];

// Official crisp vector SVG logos for creative editing tools
const TOOL_LOGOS = {
  davinci: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%23121316'/%3E%3Ccircle cx='24' cy='16' r='6' fill='%23ef4444'/%3E%3Ccircle cx='16' cy='28' r='6' fill='%233b82f6'/%3E%3Ccircle cx='32' cy='28' r='6' fill='%23eab308'/%3E%3Ccircle cx='24' cy='24' r='4' fill='%23ffffff'/%3E%3C/svg%3E",
  premiere: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%2300005B'/%3E%3Ctext x='50%25' y='58%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%23EA77FF'%3EPr%3C/text%3E%3C/svg%3E",
  aftereffects: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%2300005B'/%3E%3Ctext x='50%25' y='58%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%239999FF'%3EAe%3C/text%3E%3C/svg%3E",
  capcut: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%23000000'/%3E%3Cpath d='M13 18 L24 24 L13 30 Z M35 18 L24 24 L35 30 Z' fill='%2300f2fe'/%3E%3Cline x1='24' y1='14' x2='24' y2='34' stroke='%23ffffff' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E",
  blender: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%2318181c'/%3E%3Ccircle cx='24' cy='26' r='10' fill='%23ea7600'/%3E%3Ccircle cx='24' cy='26' r='5' fill='%232269a3'/%3E%3Ccircle cx='24' cy='26' r='2' fill='%23ffffff'/%3E%3Cpath d='M24 12 L24 16 M14 18 L18 20 M34 18 L30 20' stroke='%23ea7600' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E",
  photoshop: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%23001e36'/%3E%3Ctext x='50%25' y='58%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%2331A8FF'%3EPs%3C/text%3E%3C/svg%3E",
  audition: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%23001e36'/%3E%3Ctext x='50%25' y='58%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial,sans-serif' font-weight='900' font-size='22' fill='%2300E4BB'%3EAu%3C/text%3E%3C/svg%3E",
  finalcut: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%231c1c20'/%3E%3Cpath d='M14 16 L34 16 L30 32 L18 32 Z' fill='%233b82f6'/%3E%3Ccircle cx='24' cy='24' r='4' fill='%23f59e0b'/%3E%3Cpath d='M12 16 L36 16' stroke='%23ffffff' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E",
  default: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%2318181c'/%3E%3Cpath d='M16 16 L32 24 L16 32 Z' fill='%23d94e28'/%3E%3C/svg%3E"
};

function getToolImage(tool) {
  if (!tool) return TOOL_LOGOS.default;
  if (tool.imageUrl) return tool.imageUrl;
  if (tool.image) return tool.image;
  if (tool.photo) return tool.photo;
  if (tool.iconUrl) return tool.iconUrl;
  
  const n = (tool.name || "").toLowerCase();
  if (n.includes('davinci') || n.includes('resolve')) return TOOL_LOGOS.davinci;
  if (n.includes('premiere')) return TOOL_LOGOS.premiere;
  if (n.includes('after') || n.includes('effects') || n.includes(' ae')) return TOOL_LOGOS.aftereffects;
  if (n.includes('capcut')) return TOOL_LOGOS.capcut;
  if (n.includes('blender')) return TOOL_LOGOS.blender;
  if (n.includes('photoshop')) return TOOL_LOGOS.photoshop;
  if (n.includes('audition')) return TOOL_LOGOS.audition;
  if (n.includes('final cut') || n.includes('fcp')) return TOOL_LOGOS.finalcut;
  return TOOL_LOGOS.default;
}
if (typeof window !== "undefined") {
  window.TOOL_LOGOS = TOOL_LOGOS;
  window.getToolImage = getToolImage;
}

const DEFAULT_TOOLS = [
  { id: "tool_davinci", name: "DaVinci Resolve", role: "Color & Finish", imageUrl: TOOL_LOGOS.davinci, color: "#f59e0b" },
  { id: "tool_premiere", name: "Premiere Pro", role: "Timeline & Narrative", imageUrl: TOOL_LOGOS.premiere, color: "#a855f7" },
  { id: "tool_ae", name: "After Effects", role: "VFX & Motion Graphics", imageUrl: TOOL_LOGOS.aftereffects, color: "#38bdf8" },
  { id: "tool_capcut", name: "CapCut Pro", role: "Fast Social Retention", imageUrl: TOOL_LOGOS.capcut, color: "#06b6d4" },
  { id: "tool_blender", name: "Blender 3D", role: "3D Modeling & Animation", imageUrl: TOOL_LOGOS.blender, color: "#f97316" }
];


const DEFAULT_PROFILE = {
  name: "GANACUTS VISUALS",
  badge: "AGENCY TEAM",
  tagline: "High-retention video editing, cinematic color grading, and dynamic motion graphics by GanaCuts Visuals. Crafted with DaVinci Resolve, Premiere Pro & After Effects.",
  photo: "assets/logo.jpg",
  waUrl: "https://wa.me/917075081947?text=Hi%20GanaCuts%20Visuals,%20I%20saw%20your%20portfolio%20on%20GanaCuts%20Visuals%20and%20would%20like%20to%20hire%20you%20for%20a%20video%20editing%20project.",
  instaUrl: "https://www.instagram.com/desimadhurivibes?fqnt=MWd1d3Q5bXhzOHZ1dw==",
  agencyFolders: [],
  tools: DEFAULT_TOOLS,
  featuredEditors: []
};

// Real Messages (Loaded dynamically from Supabase database)
const DEFAULT_MESSAGES = [];

// Storage Keys
const STORAGE_KEY_CATS = "cutscale_cats_v6";
const STORAGE_KEY_VIDS = "cutscale_vids_v6";
const STORAGE_KEY_PROF = "ganacuts_prof_v2";
const STORAGE_KEY_APPS = "cutscale_apps_v6";
const STORAGE_KEY_TRASH_APPS = "cutscale_trash_apps_v1";
const STORAGE_KEY_MSGS = "cutscale_msgs_v1";
const STORAGE_KEY_PRACTICE_ASGS = "cutscale_practice_asgs_v1";
const STORAGE_KEY_CLIENT_PROJS = "cutscale_client_projs_v1";
const STORAGE_KEY_AGENCY_FOLDERS = "cutscale_agency_folders_v1";
const STORAGE_KEY_DELETED_VAULT_IDS = "ganacuts_deleted_vault_ids_v1";
const STORAGE_KEY_DELETED_APP_IDS = "ganacuts_deleted_app_ids_v1";
const STORAGE_KEY_ROSTER_METADATA = "ganacuts_roster_metadata_v2";
const STORAGE_KEY_TOOLS = "ganacuts_tools_v2";
const ADMIN_PIN = "7075";

function getPersistedRosterMetadata() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ROSTER_METADATA);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveRosterMetadataItem(editorId, updates) {
  if (!editorId) return;
  const current = getPersistedRosterMetadata();
  current[editorId] = { ...(current[editorId] || {}), ...updates, updatedAt: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEY_ROSTER_METADATA, JSON.stringify(current));
  } catch (e) {}
}

let practiceAssignments = [];
let clientProjects = [];

// Supabase Cloud Authentication & Realtime Database Configuration
const SUPABASE_URL = "https://urrvvmmurxjwqocrpxct.supabase.co";
const SUPABASE_ANON = "sb_publishable_pef_sQ4erO4VhiILPGo6Rw_HgRXR496";
const MASTER_ADMIN_EMAIL = "designsbygani@gmail.com";
let globalSupabase = null;

if (typeof window !== "undefined" && window.supabase) {
  try {
    globalSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  } catch (supaInitErr) {
    console.warn("Supabase global initialization:", supaInitErr);
  }
}

// Circular Avatar Helper for Editors (Google photo -> Uploaded photo -> DiceBear initial avatar)
function getEditorAvatarSrc(app) {
  if (app && (app.avatarUrl || app.avatar_url)) {
    return app.avatarUrl || app.avatar_url;
  }
  const seed = (app && app.name) ? encodeURIComponent(app.name) : 'Editor';
  return 'https://api.dicebear.com/7.x/initials/svg?seed=' + seed + '&backgroundColor=d94e28,3b82f6,10b981,8b5cf6,ec4899&fontSize=42';
}

// Deletion tracker to ensure deleted items never revive
function recordDeletedVaultId(id) {
  if (!id) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS);
    const arr = raw ? JSON.parse(raw) : [];
    if (!arr.includes(id)) {
      arr.push(id);
      localStorage.setItem(STORAGE_KEY_DELETED_VAULT_IDS, JSON.stringify(arr));
    }
  } catch (e) {}
}

// Supabase Agency Vault (Asset Folders, Practice Tasks & Client Projects)
async function syncAgencyVaultToSupabase() {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));

  let rawFolders = (profile && Array.isArray(profile.agencyFolders))
    ? profile.agencyFolders
    : (typeof window !== "undefined" && window.profile && Array.isArray(window.profile.agencyFolders))
      ? window.profile.agencyFolders
      : [];
  if (rawFolders.length === 0) {
    try {
      const sf = localStorage.getItem(STORAGE_KEY_AGENCY_FOLDERS);
      if (sf) rawFolders = JSON.parse(sf);
    } catch (e) {}
  }
  rawFolders = (rawFolders || []).filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));

  let rawPractice = (Array.isArray(practiceAssignments))
    ? practiceAssignments
    : (typeof window !== "undefined" && Array.isArray(window.practiceAssignments))
      ? window.practiceAssignments
      : [];
  if (rawPractice.length === 0) {
    try {
      const sp = localStorage.getItem(STORAGE_KEY_PRACTICE_ASGS);
      if (sp) rawPractice = JSON.parse(sp);
    } catch (e) {}
  }
  rawPractice = (rawPractice || []).filter(a => a && a.id && a.id !== "asg_practice_default" && !deletedIds.has(a.id));

  let rawClient = (Array.isArray(clientProjects))
    ? clientProjects
    : (typeof window !== "undefined" && Array.isArray(window.clientProjects))
      ? window.clientProjects
      : [];
  if (rawClient.length === 0) {
    try {
      const sc = localStorage.getItem(STORAGE_KEY_CLIENT_PROJS);
      if (sc) rawClient = JSON.parse(sc);
    } catch (e) {}
  }
  rawClient = (rawClient || []).filter(p => p && p.id && p.id !== "proj_client_default" && !deletedIds.has(p.id));

  let activeTools = (profile && Array.isArray(profile.tools) && profile.tools.length > 0)
    ? profile.tools
    : (typeof window !== "undefined" && window.tools && Array.isArray(window.tools) && window.tools.length > 0 ? window.tools : null);
  if (!activeTools) {
    try {
      const st = localStorage.getItem(STORAGE_KEY_TOOLS);
      if (st) activeTools = JSON.parse(st);
    } catch (e) {}
  }
  if (!Array.isArray(activeTools) || activeTools.length === 0) {
    activeTools = [...DEFAULT_TOOLS];
  }

  const curDeletedAppIds = Array.from(new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]")));

  const vaultPayload = {
    agencyFolders: rawFolders,
    practiceAssignments: rawPractice,
    clientProjects: rawClient,
    tools: activeTools,
    profileFields: profile ? {
      name: profile.name,
      badge: profile.badge,
      tagline: profile.tagline,
      photo: profile.photo,
      waUrl: profile.waUrl,
      instaUrl: profile.instaUrl
    } : null,
    featuredEditors: (profile && Array.isArray(profile.featuredEditors)) ? profile.featuredEditors : [],
    rosterMetadata: getPersistedRosterMetadata(),
    trashApplicants: (trashApplicants || []).slice(0, 50),
    deletedApplicantIds: curDeletedAppIds,
    updatedAt: Date.now()
  };

  const dbRow = {
    name: 'GanaCuts Visuals System Vault',
    status: 'active',
    assigned_project: vaultPayload,
    applied_at: new Date().toISOString()
  };

  let writeSuccess = false;

  // 1. Primary Write: Supabase Client update with eq filter (direct PATCH)
  if (globalSupabase) {
    try {
      const { data, error } = await globalSupabase
        .from('applicants')
        .update(dbRow)
        .eq('id', '__agency_system_vault__')
        .select();

      if (!error && Array.isArray(data) && data.length > 0) {
        writeSuccess = true;
      } else {
        // If row doesn't exist yet, insert it cleanly
        const { error: insErr } = await globalSupabase
          .from('applicants')
          .insert({
            id: '__agency_system_vault__',
            ...dbRow
          });
        if (!insErr) writeSuccess = true;
      }
    } catch (err) {
      console.warn("Supabase client update exception:", err);
    }
  }

  // 2. Guaranteed Fallback: Direct HTTP PATCH via PostgREST endpoint
  if (!writeSuccess && typeof fetch !== 'undefined') {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/applicants?id=eq.__agency_system_vault__`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_ANON,
          'Authorization': `Bearer ${SUPABASE_ANON}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(dbRow)
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          writeSuccess = true;
        } else {
          // Fallback insert
          await fetch(`${SUPABASE_URL}/rest/v1/applicants`, {
            method: 'POST',
            headers: {
              'apikey': SUPABASE_ANON,
              'Authorization': `Bearer ${SUPABASE_ANON}`,
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            },
            body: JSON.stringify({
              id: '__agency_system_vault__',
              ...dbRow
            })
          });
          writeSuccess = true;
        }
      }
    } catch (fetchErr) {
      console.warn("Direct fetch vault notice:", fetchErr);
    }
  }

  persistPortfolioToServer();
  return writeSuccess;
}

async function fetchSupabaseAgencyVault() {
  let vault = null;

  // 1. Fetch via Supabase Client
  if (globalSupabase) {
    try {
      const { data, error } = await globalSupabase
        .from('applicants')
        .select('*')
        .eq('id', '__agency_system_vault__')
        .maybeSingle();
      if (!error && data && data.assigned_project) {
        vault = data.assigned_project;
      }
    } catch (e) {}
  }

  // 2. Direct HTTP GET Fallback
  if (!vault && typeof fetch !== 'undefined') {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/applicants?id=eq.__agency_system_vault__`, {
        headers: {
          'apikey': SUPABASE_ANON,
          'Authorization': `Bearer ${SUPABASE_ANON}`
        }
      });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0 && list[0].assigned_project) {
          vault = list[0].assigned_project;
        }
      }
    } catch (e) {}
  }

  if (!vault) return;

  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  let needPushToRemote = false;

  // --- 1. SYNC AGENCY FOLDERS ---
  const remoteFolders = (Array.isArray(vault.agencyFolders) ? vault.agencyFolders : [])
    .filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));

  let localFolders = [];
  try {
    const sf = localStorage.getItem(STORAGE_KEY_AGENCY_FOLDERS);
    if (sf) localFolders = JSON.parse(sf);
  } catch (e) {}
  if (!Array.isArray(localFolders) || localFolders.length === 0) {
    if (profile && Array.isArray(profile.agencyFolders)) localFolders = profile.agencyFolders;
  }
  localFolders = (localFolders || []).filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));

  const folderMap = new Map();
  remoteFolders.forEach(f => folderMap.set(f.id, f));
  localFolders.forEach(lf => {
    if (!folderMap.has(lf.id)) {
      folderMap.set(lf.id, lf);
      needPushToRemote = true;
    }
  });
  const finalFolders = Array.from(folderMap.values());
  if (!profile) profile = { ...DEFAULT_PROFILE };
  profile.agencyFolders = finalFolders;
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(finalFolders));
  if (typeof window !== "undefined") window.profile = profile;

  // --- 2. SYNC PRACTICE TASKS ---
  const remotePractice = (Array.isArray(vault.practiceAssignments) ? vault.practiceAssignments : [])
    .filter(a => a && a.id && a.id !== "asg_practice_default" && !deletedIds.has(a.id));

  let localPractice = [];
  try {
    const sp = localStorage.getItem(STORAGE_KEY_PRACTICE_ASGS);
    if (sp) localPractice = JSON.parse(sp);
  } catch (e) {}
  if (!Array.isArray(localPractice) || localPractice.length === 0) {
    if (Array.isArray(practiceAssignments)) localPractice = practiceAssignments;
  }
  localPractice = (localPractice || []).filter(a => a && a.id && a.id !== "asg_practice_default" && !deletedIds.has(a.id));

  const practiceMap = new Map();
  remotePractice.forEach(p => practiceMap.set(p.id, p));
  localPractice.forEach(lp => {
    if (!practiceMap.has(lp.id)) {
      practiceMap.set(lp.id, lp);
      needPushToRemote = true;
    } else {
      const remoteItem = practiceMap.get(lp.id);
      if (lp.submissions && Object.keys(lp.submissions).length > 0) {
        remoteItem.submissions = { ...(remoteItem.submissions || {}), ...lp.submissions };
      }
    }
  });
  practiceAssignments = Array.from(practiceMap.values());
  window.practiceAssignments = practiceAssignments;
  localStorage.setItem(STORAGE_KEY_PRACTICE_ASGS, JSON.stringify(practiceAssignments));

  // --- 3. SYNC CLIENT PROJECTS ---
  const remoteClient = (Array.isArray(vault.clientProjects) ? vault.clientProjects : [])
    .filter(p => p && p.id && p.id !== "proj_client_default" && !deletedIds.has(p.id));

  let localClient = [];
  try {
    const sc = localStorage.getItem(STORAGE_KEY_CLIENT_PROJS);
    if (sc) localClient = JSON.parse(sc);
  } catch (e) {}
  if (!Array.isArray(localClient) || localClient.length === 0) {
    if (Array.isArray(clientProjects)) localClient = clientProjects;
  }
  localClient = (localClient || []).filter(p => p && p.id && p.id !== "proj_client_default" && !deletedIds.has(p.id));

  const clientMap = new Map();
  remoteClient.forEach(p => clientMap.set(p.id, p));
  localClient.forEach(lc => {
    if (!clientMap.has(lc.id)) {
      clientMap.set(lc.id, lc);
      needPushToRemote = true;
    } else {
      const remoteItem = clientMap.get(lc.id);
      if (lc.submissions && Object.keys(lc.submissions).length > 0) {
        remoteItem.submissions = { ...(remoteItem.submissions || {}), ...lc.submissions };
      }
    }
  });
  clientProjects = Array.from(clientMap.values());
  window.clientProjects = clientProjects;
  localStorage.setItem(STORAGE_KEY_CLIENT_PROJS, JSON.stringify(clientProjects));

  // Sync tools, profile fields & featured editors from authoritative Supabase vault
  if (vault.profileFields && typeof vault.profileFields === 'object') {
    if (!profile) profile = { ...DEFAULT_PROFILE };
    profile = { ...profile, ...vault.profileFields };
    localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
    if (typeof window !== "undefined") window.profile = profile;
  }
  if (Array.isArray(vault.tools)) {
    if (!profile) profile = { ...DEFAULT_PROFILE };
    profile.tools = vault.tools;
    localStorage.setItem(STORAGE_KEY_TOOLS, JSON.stringify(profile.tools));
    localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
    if (typeof window !== "undefined") {
      window.profile = profile;
      window.tools = profile.tools;
    }
    if (typeof renderTools === 'function') renderTools();
  }
  if (Array.isArray(vault.featuredEditors)) {
    if (!profile) profile = { ...DEFAULT_PROFILE };
    profile.featuredEditors = vault.featuredEditors;
    localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
    if (typeof window !== "undefined") window.profile = profile;
  }

  // Restore and merge persisted Roster Metadata (Special, Normal, Basic Tiers & Admin Notes)
  if (vault.rosterMetadata && typeof vault.rosterMetadata === 'object') {
    const localMeta = getPersistedRosterMetadata();
    const mergedMeta = { ...vault.rosterMetadata, ...localMeta };
    localStorage.setItem(STORAGE_KEY_ROSTER_METADATA, JSON.stringify(mergedMeta));

    if (Array.isArray(applicants)) {
      let rosterChanged = false;
      applicants.forEach(a => {
        if (!a || !a.id) return;
        const meta = mergedMeta[a.id];
        if (meta) {
          if (meta.editorTier && a.editorTier !== meta.editorTier) { a.editorTier = meta.editorTier; rosterChanged = true; }
          if (meta.role && a.role !== meta.role) { a.role = meta.role; rosterChanged = true; }
          if (meta.isManager !== undefined && a.isManager !== meta.isManager) { a.isManager = meta.isManager; rosterChanged = true; }
          if (meta.adminDescription !== undefined && !a.adminDescription) { a.adminDescription = meta.adminDescription; rosterChanged = true; }
          if (meta.status && a.status !== meta.status) { a.status = meta.status; rosterChanged = true; }
          if (meta.isApproved !== undefined && a.isApproved !== meta.isApproved) { a.isApproved = meta.isApproved; rosterChanged = true; }
        }
      });
      if (rosterChanged) {
        localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
      }
    }
  }

  // Restore and merge Recycle Bin (Trash)
  if (Array.isArray(vault.trashApplicants) && vault.trashApplicants.length > 0) {
    const trashMap = new Map();
    (trashApplicants || []).forEach(t => { if (t && t.id) trashMap.set(t.id, t); });
    vault.trashApplicants.forEach(t => { if (t && t.id) trashMap.set(t.id, t); });
    trashApplicants = Array.from(trashMap.values());
    localStorage.setItem(STORAGE_KEY_TRASH_APPS, JSON.stringify(trashApplicants));

    const curDeletedApps = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
    trashApplicants.forEach(t => { if (t && t.id) curDeletedApps.add(t.id); });
    if (Array.isArray(vault.deletedApplicantIds)) {
      vault.deletedApplicantIds.forEach(id => { if (id) curDeletedApps.add(id); });
    }
    localStorage.setItem(STORAGE_KEY_DELETED_APP_IDS, JSON.stringify(Array.from(curDeletedApps)));

    // Ensure trashed applicants NEVER resurrect on active roster
    if (Array.isArray(applicants)) {
      const prevLen = applicants.length;
      applicants = applicants.filter(a => a && a.id && !curDeletedApps.has(a.id) && !trashMap.has(a.id));
      if (applicants.length !== prevLen) {
        localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
      }
    }
  }

  // Persist synced state to server disk
  persistPortfolioToServer();

  if (needPushToRemote) {
    syncAgencyVaultToSupabase();
  }

  // Refresh all UI components in Admin Studio and Editor Dashboard
  if (typeof renderAdminFolders === 'function') renderAdminFolders();
  if (typeof renderAdminToolsList === 'function') renderAdminToolsList();
  if (typeof renderAdminFeaturedEditorsList === 'function') renderAdminFeaturedEditorsList();
  if (typeof renderAdminPracticeTasksTable === 'function') renderAdminPracticeTasksTable();
  if (typeof renderAdminClientProjectsTable === 'function') renderAdminClientProjectsTable();
  if (typeof renderAdminSubmissionsQueue === 'function') renderAdminSubmissionsQueue();
  if (typeof renderAgencyFolders === 'function') renderAgencyFolders();
  if (typeof renderEditorStudio === 'function' && typeof currentEditor !== 'undefined' && currentEditor) renderEditorStudio();
  if (typeof renderPracticeAssignments === 'function' && typeof currentEditor !== 'undefined' && currentEditor) renderPracticeAssignments(currentEditor);
  if (typeof renderClientProjects === 'function' && typeof currentEditor !== 'undefined' && currentEditor) renderClientProjects(currentEditor);
}

// Supabase Database Sync Operations
async function syncApplicantToSupabase(app) {
  if (!app) return { success: false, error: 'No applicant provided' };
  if (app.id === '__agency_system_vault__' || (typeof app.id === 'string' && app.id.startsWith('__'))) return { success: true };

  // Persist roster metadata permanently
  saveRosterMetadataItem(app.id, {
    editorTier: app.editorTier,
    role: app.role,
    isManager: app.isManager,
    adminDescription: app.adminDescription,
    status: app.status,
    isApproved: app.isApproved
  });

  const payload = {
    id: app.id,
    name: app.name,
    email: app.email,
    phone: app.phone,
    city: app.city || "Remote",
    tools: [app.tools, app.otherTools].filter(Boolean).join(", "),
    portfolio: app.portfolio || "",
    specialization: app.specialization || "Video Editing",
    rate: app.rate || "Negotiable",
    status: app.status || "pending",
    admin_feedback: app.adminFeedback || "",
    applied_at: app.appliedAt || new Date().toISOString()
  };
  if (app.assignedProject) payload.assigned_project = app.assignedProject;
  if (app.submittedDraft) payload.submitted_draft = app.submittedDraft;
  if (app.avatarUrl || app.avatar_url) payload.avatar_url = app.avatarUrl || app.avatar_url;
  if (app.editorTier) payload.editor_tier = app.editorTier;
  if (app.adminDescription !== undefined) payload.admin_description = app.adminDescription;
  if (app.isApproved !== undefined) payload.is_approved = app.isApproved;
  if (app.role) payload.role = app.role;
  if (app.isManager !== undefined) payload.is_manager = app.isManager;
  if (app.languages) payload.languages = app.languages;

  let directSuccess = false;
  let lastError = null;

  if (globalSupabase) {
    try {
      const { error } = await globalSupabase.from('applicants').upsert(payload, { onConflict: 'id' });
      if (!error) {
        directSuccess = true;
      } else {
        lastError = error;
        // If column doesn't exist yet in Supabase schema (42703), omit new columns and retry smoothly
        if (error.code === '42703') {
          delete payload.avatar_url;
          delete payload.editor_tier;
          delete payload.admin_description;
          delete payload.is_approved;
          delete payload.role;
          delete payload.is_manager;
          delete payload.languages;
          const retry = await globalSupabase.from('applicants').upsert(payload, { onConflict: 'id' });
          if (!retry.error) {
            directSuccess = true;
            lastError = null;
          } else {
            lastError = retry.error;
          }
        }
      }
    } catch (err) {
      lastError = err;
      console.warn("Supabase applicant sync notice:", err.message || err);
    }
  }

  // Guaranteed fallback via serverless /api/sync-applicant (uses service role if configured)
  if (!directSuccess) {
    try {
      const serverRes = await fetch('/api/sync-applicant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicant: app, payload })
      });
      if (serverRes.ok) {
        const sData = await serverRes.json();
        if (sData && sData.success) {
          directSuccess = true;
          lastError = null;
        } else if (sData && sData.code === '42501') {
          window._supabaseRlsBlocked = true;
        }
      }
    } catch (e) {}
  }

  if (lastError && lastError.code === '42501') {
    window._supabaseRlsBlocked = true;
    console.error("[GanaCuts Sync] Supabase RLS is blocking inserts (Code 42501). Run supabase-fix-rls.sql in Supabase Dashboard.");
    if (typeof window.updateSupabaseBannerVisibility === 'function') {
      window.updateSupabaseBannerVisibility(true);
    }
  }

  return { success: directSuccess, error: lastError };
}

async function syncAllApplicantsToSupabase() {
  if (!Array.isArray(applicants) || applicants.length === 0) return { total: 0, synced: 0 };
  let count = 0;
  for (const app of applicants) {
    if (!app || app.id === '__agency_system_vault__' || (typeof app.id === 'string' && app.id.startsWith('__'))) continue;
    const res = await syncApplicantToSupabase(app);
    if (res && res.success) count++;
  }
  return { total: applicants.length, synced: count };
}

async function syncMessageToSupabase(msg) {
  if (!globalSupabase || !msg) return;
  try {
    const payload = {
      id: msg.id,
      editor_id: msg.editorId,
      sender: msg.sender,
      sender_name: msg.senderName,
      text: msg.text,
      timestamp: msg.timestamp,
      time_str: msg.timeStr
    };
    await globalSupabase.from('messages').insert(payload);
  } catch (err) {
    console.warn("Supabase message sync notice:", err.message || err);
  }
}

async function syncAllCategoriesToSupabase() {
  if (!globalSupabase || !Array.isArray(categories)) return;
  try {
    for (let i = 0; i < categories.length; i++) {
      const c = categories[i];
      await globalSupabase.from('categories').upsert({
        id: c.id,
        name: c.name || c.label,
        label: c.name || c.label,
        subtitle: c.subtitle || "",
        aspect: c.aspect || "9:16",
        order_index: c.order || i + 1
      }, { onConflict: 'id' });
    }
  } catch (err) {
    console.warn("Supabase categories sync notice:", err.message || err);
  }
}

async function syncAllVideosToSupabase() {
  if (!globalSupabase || !Array.isArray(videos)) return;
  try {
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      await globalSupabase.from('portfolio_videos').upsert({
        id: v.id,
        category: v.categoryId,
        title: v.title,
        client: v.client || "GanaCuts Visuals",
        aspect: v.aspect || "9:16",
        src: v.videoUrl,
        duration: v.duration || "",
        views: v.views || "",
        thumbnail: v.thumbnail || "",
        order_index: i
      }, { onConflict: 'id' });
    }
  } catch (err) {
    console.warn("Supabase videos sync notice:", err.message || err);
  }
}

async function fetchSupabaseCategories() {
  if (!globalSupabase) return;
  try {
    const { data, error } = await globalSupabase.from('categories').select('*').order('order_index', { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      categories = data.map(c => ({
        id: c.id,
        name: c.name || c.label,
        subtitle: c.subtitle || "HIGH-RETENTION EDITING & PACING",
        aspect: c.aspect || "9:16",
        order: c.order_index
      }));
      localStorage.setItem(STORAGE_KEY_CATS, JSON.stringify(categories));
      if (typeof renderPortfolio === 'function') renderPortfolio();
      if (typeof updateAdminUI === 'function') updateAdminUI();
    }
  } catch (err) {
    console.warn("Supabase fetch categories notice:", err.message || err);
  }
}

async function fetchSupabaseVideos() {
  if (!globalSupabase) return;
  try {
    const { data, error } = await globalSupabase.from('portfolio_videos').select('*').order('order_index', { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      videos = data.map(v => ({
        id: v.id,
        categoryId: v.category,
        title: v.title,
        duration: v.duration,
        videoUrl: v.src,
        thumbnail: v.thumbnail || ""
      }));
      localStorage.setItem(STORAGE_KEY_VIDS, JSON.stringify(videos));
      if (typeof renderPortfolio === 'function') renderPortfolio();
      if (typeof updateAdminUI === 'function') updateAdminUI();
    }
  } catch (err) {
    console.warn("Supabase fetch videos notice:", err.message || err);
  }
}

async function fetchSupabaseApplicants() {
  if (!globalSupabase) return;
  try {
    const { data, error } = await globalSupabase.from('applicants').select('*');
    if (!error && Array.isArray(data) && data.length > 0) {
      const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
      const metaMap = getPersistedRosterMetadata();

      data.forEach(remote => {
        // Skip any legacy fake accounts or items in trash bin / tombstones
        if (remote.id === 'app_1' || remote.id === 'app_2' || remote.id === 'app_3' || remote.id === '__agency_system_vault__') return;
        if (deletedAppIds.has(remote.id)) return;
        if (typeof trashApplicants !== 'undefined' && Array.isArray(trashApplicants) && trashApplicants.some(t => t.id === remote.id)) return;

        const localIdx = applicants.findIndex(a => a.id === remote.id || (remote.email && a.email && a.email.toLowerCase() === remote.email.toLowerCase()));
        const meta = metaMap[remote.id] || {};
        const local = localIdx >= 0 ? applicants[localIdx] : null;

        const finalTier = (local && local.editorTier) || meta.editorTier || remote.editor_tier || remote.editorTier || 'normal';
        const finalDesc = (local && local.adminDescription !== undefined) ? local.adminDescription : (meta.adminDescription !== undefined ? meta.adminDescription : (remote.admin_description || remote.adminDescription || ''));
        const finalRole = (local && local.role) || meta.role || remote.role || (remote.is_manager ? 'manager' : 'editor');
        const finalApproved = (local && local.isApproved !== undefined) ? local.isApproved : (meta.isApproved !== undefined ? meta.isApproved : (remote.is_approved !== undefined ? remote.is_approved : Boolean(finalTier === 'special' || finalTier === 'basic')));
        const finalStatus = (local && local.status) || meta.status || remote.status || (finalApproved ? "selected" : "pending");

        const mapped = {
          id: remote.id,
          name: (local && local.name) || remote.name,
          email: remote.email,
          phone: (local && local.phone) || remote.phone || '',
          city: (local && local.city) || remote.city || 'Remote',
          tools: (local && local.tools) || remote.tools || '',
          portfolio: (local && local.portfolio) || remote.portfolio || '',
          specialization: (local && local.specialization) || remote.specialization || 'Video Editing',
          rate: (local && local.rate) || remote.rate || '',
          password: remote.password || "1234",
          status: finalStatus,
          isApproved: finalApproved,
          adminFeedback: (local && local.adminFeedback) || remote.admin_feedback || remote.adminFeedback || "",
          appliedAt: (local && local.appliedAt) || remote.applied_at || remote.appliedAt,
          assignedProject: remote.assigned_project || remote.assignedProject || null,
          submittedDraft: remote.submitted_draft || remote.submittedDraft || null,
          avatarUrl: (local && local.avatarUrl) || remote.avatar_url || remote.avatarUrl || null,
          role: finalRole,
          isManager: Boolean(finalRole === 'manager' || remote.is_manager || remote.isManager),
          editorTier: finalTier,
          adminDescription: finalDesc,
          languages: (local && local.languages) || remote.languages || ''
        };

        if (localIdx >= 0) {
          applicants[localIdx] = { ...local, ...mapped };
        } else {
          applicants.push(mapped);
        }
      });
      // Purge fake demo entries
      applicants = applicants.filter(a => a && a.id !== "app_2" && a.id !== "app_3" && a.id !== '__agency_system_vault__' && !a.id.startsWith('__'));
      localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
      if (typeof window !== "undefined") window.applicants = applicants;
      if (typeof updateAdminUI === 'function') updateAdminUI();
      if (typeof renderApplicantsManager === 'function') renderApplicantsManager();
      if (typeof renderManagerRosterInEditor === 'function' && typeof currentEditor !== 'undefined' && currentEditor) {
        renderManagerRosterInEditor(currentEditor);
      }
      if (typeof window.initAiCopilot === 'function') {
        window.initAiCopilot();
      }
      if (typeof window.updateAiCopilotBadge === 'function') {
        window.updateAiCopilotBadge();
      }
    } else if (!error && (!data || data.length === 0)) {
      // Supabase is accessible but table has 0 rows.
      // If local storage also has 0 rows, populate from server backup
      if (!applicants || applicants.length === 0) {
        try {
          const bRes = await fetch('/api/sync-applicant?action=backup');
          if (bRes.ok) {
            const bData = await bRes.json();
            if (bData.success && Array.isArray(bData.applicants) && bData.applicants.length > 0) {
              applicants = bData.applicants;
              localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
              if (typeof window !== "undefined") window.applicants = applicants;
              if (typeof updateAdminUI === 'function') updateAdminUI();
              if (typeof renderApplicantsManager === 'function') renderApplicantsManager();
            }
          }
        } catch (be) {}
      }
    }

    // Always check serverless cloud bridge for any new members registered across devices
    try {
      const bridgeRes = await fetch('/api/sync-applicant?action=applicants');
      if (bridgeRes.ok) {
        const bData = await bridgeRes.json();
        if (bData && Array.isArray(bData.applicants) && bData.applicants.length > 0) {
          let hasNew = false;
          bData.applicants.forEach(cloudApp => {
            if (!cloudApp || !cloudApp.id) return;
            const idx = applicants.findIndex(a => a.id === cloudApp.id || (cloudApp.email && a.email && a.email.toLowerCase() === cloudApp.email.toLowerCase()));
            if (idx < 0) {
              applicants.unshift(cloudApp);
              hasNew = true;
            } else {
              // Update details if cloud has newer info
              applicants[idx] = { ...applicants[idx], ...cloudApp };
            }
          });
          if (hasNew) {
            localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
            if (typeof window !== "undefined") window.applicants = applicants;
            if (typeof updateAdminUI === 'function') updateAdminUI();
            if (typeof renderApplicantsManager === 'function') renderApplicantsManager();
          }
        }
      }
    } catch (bridgeErr) {}
  } catch (err) {
    if (err && (err.code === '42501' || (err.message && err.message.includes('row-level security')))) {
      window._supabaseRlsBlocked = true;
    }
    console.warn("Supabase fetch applicants notice:", err.message || err);
  }
}

// Supabase Connection & RLS Health Diagnostic Check
async function checkSupabaseHealth() {
  const result = { healthy: false, rlsBlocked: false, count: 0, error: null };
  if (!globalSupabase) return { ...result, error: 'Supabase client not initialized' };

  try {
    const { data, error } = await globalSupabase.from('applicants').select('id');
    if (error) {
      const isRls = error.code === '42501' || (error.message && error.message.includes('row-level security'));
      result.rlsBlocked = isRls;
      result.error = error.message;
      window._supabaseRlsBlocked = isRls;
      return result;
    }

    result.count = Array.isArray(data) ? data.length : 0;

    // Test write capabilities (probe for RLS check)
    const probeRes = await fetch(`${SUPABASE_URL}/rest/v1/applicants`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON,
        'Authorization': `Bearer ${SUPABASE_ANON}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        id: '__probe_check__',
        name: 'GanaCuts System Health Probe',
        email: 'probe@ganacuts.com'
      })
    });

    if (probeRes.status === 401 || probeRes.status === 403) {
      const txt = await probeRes.text();
      const isRls = txt.includes('42501') || txt.includes('row-level security');
      result.rlsBlocked = isRls;
      result.error = isRls ? 'Row-level security (RLS) is blocking inserts' : 'Write access denied';
      window._supabaseRlsBlocked = isRls;
      return result;
    }

    if (probeRes.ok) {
      // Write succeeded! Clean up probe row
      await fetch(`${SUPABASE_URL}/rest/v1/applicants?id=eq.__probe_check__`, {
        method: 'DELETE',
        headers: { 'apikey': SUPABASE_ANON, 'Authorization': `Bearer ${SUPABASE_ANON}` }
      });
      result.healthy = true;
      result.rlsBlocked = false;
      window._supabaseRlsBlocked = false;
      return result;
    }

    result.healthy = true;
    return result;
  } catch (e) {
    result.error = e.message;
    return result;
  }
}

async function fetchSupabaseMessages() {
  if (!globalSupabase) return;
  try {
    const { data, error } = await globalSupabase.from('messages').select('*').order('timestamp', { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      const merged = [...messages];
      data.forEach(remote => {
        if (!merged.some(m => m.id === remote.id)) {
          merged.push({
            id: remote.id,
            editorId: remote.editor_id || remote.editorId,
            sender: remote.sender,
            senderName: remote.sender_name || remote.senderName,
            text: remote.text,
            timestamp: remote.timestamp,
            timeStr: remote.time_str || remote.timeStr
          });
        }
      });
      messages = merged.filter(m => m && !["msg_1", "msg_2", "msg_3", "msg_4", "msg_5"].includes(m.id));
      localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(messages));
      if (typeof renderAdminChatMessages === 'function') renderAdminChatMessages();
      if (typeof renderEditorChat === 'function') renderEditorChat();
    }
  } catch (err) {
    console.warn("Supabase fetch messages notice:", err.message || err);
  }
}

// Background persist to server disk (data/portfolio.json)
async function persistPortfolioToServer() {
  try {
    const rawFolders = (profile && Array.isArray(profile.agencyFolders)) ? profile.agencyFolders : [];
    const payload = { 
      categories, 
      videos, 
      profile, 
      agencyFolders: rawFolders,
      practiceAssignments: practiceAssignments || [],
      clientProjects: clientProjects || []
      // Note: Private applicants are NEVER saved to public portfolio JSON
    };
    await fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    // Non-blocking in serverless/static environments
  }
}

async function fetchRemotePortfolioData() {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  try {
    const res = await fetch('/api/portfolio');
    if (res.ok) {
      const data = await res.json();
      let changed = false;
      if (data && Array.isArray(data.videos) && data.videos.length > 0) {
        videos = data.videos;
        localStorage.setItem(STORAGE_KEY_VIDS, JSON.stringify(videos));
        changed = true;
      }
      if (data && Array.isArray(data.categories) && data.categories.length > 0) {
        categories = data.categories;
        localStorage.setItem(STORAGE_KEY_CATS, JSON.stringify(categories));
        changed = true;
      }
      const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
      const trashIds = new Set((trashApplicants || []).map(t => t.id));

      if (data && Array.isArray(data.applicants) && data.applicants.length > 0) {
        const aMap = new Map();
        // 1. In-memory local applicants (from localStorage) take absolute precedence
        (applicants || []).forEach(a => {
          if (a && a.id && !trashIds.has(a.id) && !deletedAppIds.has(a.id)) {
            aMap.set(a.id, a);
          }
        });
        // 2. Incoming remote applicants from portfolio.json: ONLY add if not deleted, not trashed
        data.applicants.forEach(remote => {
          if (remote && remote.id && !trashIds.has(remote.id) && !deletedAppIds.has(remote.id)) {
            if (!aMap.has(remote.id)) {
              aMap.set(remote.id, remote);
            } else {
              // Local already has this editor! Preserve local edits: editorTier, status, adminDescription, isApproved, notes
              const local = aMap.get(remote.id);
              aMap.set(remote.id, {
                ...remote,
                ...local,
                editorTier: local.editorTier || remote.editorTier || 'normal',
                status: local.status || remote.status || 'pending',
                adminDescription: local.adminDescription !== undefined ? local.adminDescription : (remote.adminDescription || ''),
                isApproved: local.isApproved !== undefined ? local.isApproved : remote.isApproved
              });
            }
          }
        });
        applicants = Array.from(aMap.values());
        window.applicants = applicants;
        localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
        changed = true;
      }
      if (data && Array.isArray(data.practiceAssignments) && data.practiceAssignments.length > 0) {
        const pMap = new Map();
        (practiceAssignments || []).forEach(a => { if (a && a.id && !deletedIds.has(a.id)) pMap.set(a.id, a); });
        data.practiceAssignments.forEach(a => { if (a && a.id && !deletedIds.has(a.id)) pMap.set(a.id, a); });
        practiceAssignments = Array.from(pMap.values());
        window.practiceAssignments = practiceAssignments;
        localStorage.setItem(STORAGE_KEY_PRACTICE_ASGS, JSON.stringify(practiceAssignments));
        changed = true;
      }
      if (data && Array.isArray(data.clientProjects) && data.clientProjects.length > 0) {
        const cMap = new Map();
        (clientProjects || []).forEach(p => { if (p && p.id && !deletedIds.has(p.id)) cMap.set(p.id, p); });
        data.clientProjects.forEach(p => { if (p && p.id && !deletedIds.has(p.id)) cMap.set(p.id, p); });
        clientProjects = Array.from(cMap.values());
        window.clientProjects = clientProjects;
        localStorage.setItem(STORAGE_KEY_CLIENT_PROJS, JSON.stringify(clientProjects));
        changed = true;
      }
      if (data && data.profile) {
        let serverFolders = Array.isArray(data.profile.agencyFolders)
          ? data.profile.agencyFolders
          : (Array.isArray(data.agencyFolders) ? data.agencyFolders : []);
        serverFolders = serverFolders.filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));

        const fMap = new Map();
        (profile && profile.agencyFolders ? profile.agencyFolders : []).forEach(f => {
          if (f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id)) fMap.set(f.id, f);
        });
        serverFolders.forEach(f => fMap.set(f.id, f));
        const currentFolders = Array.from(fMap.values());

        const hasStoredTools = Boolean(localStorage.getItem(STORAGE_KEY_TOOLS));
        let storedToolsArr = [];
        try { if (hasStoredTools) storedToolsArr = JSON.parse(localStorage.getItem(STORAGE_KEY_TOOLS) || "[]"); } catch (e) {}

        const incomingTools = (profile && Array.isArray(profile.tools) && profile.tools.length > 0)
          ? profile.tools
          : (hasStoredTools ? storedToolsArr : (Array.isArray(data.profile.tools) && data.profile.tools.length > 0 ? data.profile.tools : [...DEFAULT_TOOLS]));

        const incomingFeatured = Array.isArray(data.profile.featuredEditors)
          ? data.profile.featuredEditors
          : (profile && Array.isArray(profile.featuredEditors) ? profile.featuredEditors : []);

        const hasStoredProf = Boolean(localStorage.getItem(STORAGE_KEY_PROF));
        profile = hasStoredProf
          ? { ...DEFAULT_PROFILE, ...data.profile, ...profile, agencyFolders: currentFolders, tools: incomingTools, featuredEditors: incomingFeatured }
          : { ...DEFAULT_PROFILE, ...data.profile, agencyFolders: currentFolders, tools: incomingTools, featuredEditors: incomingFeatured };
        if (!profile.photo || profile.photo.includes("ganesh.jpg")) {
          profile.photo = "assets/logo.jpg";
        }
        localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
        localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(currentFolders));
        if (typeof window !== "undefined") window.profile = profile;
        changed = true;
      }
      if (changed) {
        if (typeof renderPortfolio === 'function') renderPortfolio();
        if (typeof renderTools === 'function') renderTools();
        if (typeof renderFeaturedEditors === 'function') renderFeaturedEditors();
        if (typeof renderAdminFolders === 'function') renderAdminFolders();
        if (typeof renderAgencyFolders === 'function') renderAgencyFolders();
        if (typeof renderAdminPracticeTasksTable === 'function') renderAdminPracticeTasksTable();
        if (typeof renderAdminClientProjectsTable === 'function') renderAdminClientProjectsTable();
        if (typeof renderAdminToolsList === 'function') renderAdminToolsList();
        if (typeof renderAdminFeaturedEditorsList === 'function') renderAdminFeaturedEditorsList();
        if (typeof renderApplicantsManager === 'function') renderApplicantsManager();
        if (typeof renderAgencySheet === 'function') renderAgencySheet();
        if (typeof updateAdminUI === 'function') updateAdminUI();
        if (typeof currentEditor !== 'undefined' && currentEditor) {
          if (typeof renderPracticeAssignments === 'function') renderPracticeAssignments(currentEditor);
          if (typeof renderClientProjects === 'function') renderClientProjects(currentEditor);
          if (typeof renderManagerRosterInEditor === 'function' && (currentEditor.role === 'manager' || currentEditor.isManager)) {
            renderManagerRosterInEditor(currentEditor);
          }
        }
      }
    }
  } catch (e) {
    try {
      const res2 = await fetch('/data/portfolio.json');
      if (res2.ok) {
        const data2 = await res2.json();
        if (data2 && Array.isArray(data2.videos) && data2.videos.length > 0) {
          videos = data2.videos;
          localStorage.setItem(STORAGE_KEY_VIDS, JSON.stringify(videos));
        }
        if (data2 && Array.isArray(data2.categories) && data2.categories.length > 0) {
          categories = data2.categories;
          localStorage.setItem(STORAGE_KEY_CATS, JSON.stringify(categories));
        }
        const deletedAppIds2 = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
        const trashIds2 = new Set((trashApplicants || []).map(t => t.id));

        if (data2 && Array.isArray(data2.applicants) && data2.applicants.length > 0) {
          const aMap = new Map();
          (applicants || []).forEach(a => {
            if (a && a.id && !trashIds2.has(a.id) && !deletedAppIds2.has(a.id)) {
              aMap.set(a.id, a);
            }
          });
          data2.applicants.forEach(remote => {
            if (remote && remote.id && !trashIds2.has(remote.id) && !deletedAppIds2.has(remote.id)) {
              if (!aMap.has(remote.id)) {
                aMap.set(remote.id, remote);
              } else {
                const local = aMap.get(remote.id);
                aMap.set(remote.id, {
                  ...remote,
                  ...local,
                  editorTier: local.editorTier || remote.editorTier || 'normal',
                  status: local.status || remote.status || 'pending',
                  adminDescription: local.adminDescription !== undefined ? local.adminDescription : (remote.adminDescription || ''),
                  isApproved: local.isApproved !== undefined ? local.isApproved : remote.isApproved
                });
              }
            }
          });
          applicants = Array.from(aMap.values());
          window.applicants = applicants;
          localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
        }
        if (data2 && Array.isArray(data2.practiceAssignments)) {
          practiceAssignments = data2.practiceAssignments.filter(a => a && a.id && !deletedIds.has(a.id));
          window.practiceAssignments = practiceAssignments;
          localStorage.setItem(STORAGE_KEY_PRACTICE_ASGS, JSON.stringify(practiceAssignments));
        }
        if (data2 && Array.isArray(data2.clientProjects)) {
          clientProjects = data2.clientProjects.filter(p => p && p.id && !deletedIds.has(p.id));
          window.clientProjects = clientProjects;
          localStorage.setItem(STORAGE_KEY_CLIENT_PROJS, JSON.stringify(clientProjects));
        }
        if (data2 && data2.profile) {
          let currentFolders = Array.isArray(data2.profile.agencyFolders)
            ? data2.profile.agencyFolders
            : (Array.isArray(data2.agencyFolders) ? data2.agencyFolders : (profile && profile.agencyFolders ? profile.agencyFolders : []));
          currentFolders = currentFolders.filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));
          profile = { ...DEFAULT_PROFILE, ...data2.profile, agencyFolders: currentFolders };
          if (!Array.isArray(profile.tools) || profile.tools.length === 0) profile.tools = [...DEFAULT_TOOLS];
          if (!Array.isArray(profile.featuredEditors)) profile.featuredEditors = [];
          localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
          localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(currentFolders));
          if (typeof window !== "undefined") window.profile = profile;
        }
        if (typeof renderApplicantsManager === 'function') renderApplicantsManager();
        if (typeof updateAdminUI === 'function') updateAdminUI();
      }
    } catch (e2) {}
  }
}

if (typeof window !== "undefined") {
  window.syncApplicantToSupabase = syncApplicantToSupabase;
  window.syncAllApplicantsToSupabase = syncAllApplicantsToSupabase;
  window.checkSupabaseHealth = checkSupabaseHealth;
  window.syncMessageToSupabase = syncMessageToSupabase;
  window.syncAllCategoriesToSupabase = syncAllCategoriesToSupabase;
  window.syncAllVideosToSupabase = syncAllVideosToSupabase;
  window.fetchSupabaseApplicants = fetchSupabaseApplicants;
  window.fetchSupabaseMessages = fetchSupabaseMessages;
  window.fetchSupabaseVideos = fetchSupabaseVideos;
  window.fetchSupabaseCategories = fetchSupabaseCategories;
  window.SUPABASE_CLIENT = globalSupabase;
  window.SUPABASE_URL = SUPABASE_URL;
  window.SUPABASE_ANON = SUPABASE_ANON;
  window.MASTER_ADMIN_EMAIL = MASTER_ADMIN_EMAIL;
  window.STORAGE_KEY_AGENCY_FOLDERS = STORAGE_KEY_AGENCY_FOLDERS;
  window.syncAgencyVaultToSupabase = syncAgencyVaultToSupabase;
  window.fetchSupabaseAgencyVault = fetchSupabaseAgencyVault;
  window.getEditorAvatarSrc = getEditorAvatarSrc;
  window.saveAgencyFoldersAndSync = saveAgencyFoldersAndSync;
  window.savePracticeAssignmentsAndSync = savePracticeAssignmentsAndSync;
  window.saveClientProjectsAndSync = saveClientProjectsAndSync;
}

// Application State
let categories = [];
let videos = [];
let applicants = [];
let trashApplicants = [];
let messages = [];
let profile = { ...DEFAULT_PROFILE };
let currentlyPlayingCardId = null;

// Initialize Storage
function initData() {
  const storedCats = localStorage.getItem(STORAGE_KEY_CATS);
  if (storedCats) {
    try {
      const parsed = JSON.parse(storedCats);
      if (parsed.some(c => c.id === 'cat_podcasts' || c.id === 'cat_long_form')) {
        categories = [...DEFAULT_CATEGORIES];
        saveCategories();
      } else {
        categories = parsed;
      }
    } catch (e) {
      categories = [...DEFAULT_CATEGORIES];
    }
  } else {
    categories = [...DEFAULT_CATEGORIES];
    saveCategories();
  }

  const storedVids = localStorage.getItem(STORAGE_KEY_VIDS);
  if (storedVids) {
    try {
      const parsedV = JSON.parse(storedVids);
      if (parsedV.some(v => v.videoUrl && v.videoUrl.includes('flower.mp4'))) {
        videos = [...DEFAULT_VIDEOS];
        saveVideos();
      } else {
        videos = parsedV;
      }
    } catch (e) {
      videos = [...DEFAULT_VIDEOS];
    }
  } else {
    videos = [...DEFAULT_VIDEOS];
    saveVideos();
  }

  const storedProf = localStorage.getItem(STORAGE_KEY_PROF);
  profile = storedProf ? JSON.parse(storedProf) : { ...DEFAULT_PROFILE };
  if (!profile.instaUrl) {
    profile.instaUrl = DEFAULT_PROFILE.instaUrl;
  }
  if (!profile.name || profile.name === "CUTSCALE MEDIA") {
    profile.name = DEFAULT_PROFILE.name;
    profile.tagline = DEFAULT_PROFILE.tagline;
  }
  if (!profile.photo || profile.photo.includes("ganesh.jpg")) {
    profile.photo = "assets/logo.jpg";
  }
  if (!Array.isArray(profile.agencyFolders) || profile.agencyFolders.length === 0) {
    try {
      const storedFolders = localStorage.getItem(STORAGE_KEY_AGENCY_FOLDERS);
      if (storedFolders) profile.agencyFolders = JSON.parse(storedFolders);
    } catch (e) {}
  }
  if (!Array.isArray(profile.agencyFolders)) {
    profile.agencyFolders = [];
  }
  // Strip legacy demo folder
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  profile.agencyFolders = profile.agencyFolders.filter(f => f && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));
  // Load custom tools from dedicated storage key
  try {
    const storedTools = localStorage.getItem(STORAGE_KEY_TOOLS);
    if (storedTools) {
      const parsedTools = JSON.parse(storedTools);
      if (Array.isArray(parsedTools) && parsedTools.length > 0) {
        profile.tools = parsedTools;
      }
    }
  } catch (e) {}
  if (!Array.isArray(profile.tools) || profile.tools.length === 0) {
    profile.tools = [...DEFAULT_TOOLS];
  }
  if (!Array.isArray(profile.featuredEditors)) {
    profile.featuredEditors = [];
  }
  localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(profile.agencyFolders));
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  localStorage.setItem(STORAGE_KEY_TOOLS, JSON.stringify(profile.tools));
  if (typeof window !== "undefined") {
    window.profile = profile;
    window.tools = profile.tools;
  }

  const storedTrash = localStorage.getItem(STORAGE_KEY_TRASH_APPS);
  trashApplicants = storedTrash ? JSON.parse(storedTrash) : [];
  localStorage.setItem(STORAGE_KEY_TRASH_APPS, JSON.stringify(trashApplicants));

  const deletedAppIdsInit = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
  const trashIdsInit = new Set((trashApplicants || []).map(t => t.id));

  const storedApps = localStorage.getItem(STORAGE_KEY_APPS);
  applicants = storedApps ? JSON.parse(storedApps) : [...DEFAULT_APPLICANTS];
  applicants = applicants.filter(a => a && a.id !== "app_1" && a.id !== "app_2" && a.id !== "app_3" && a.id !== '__agency_system_vault__' && !a.id.startsWith('__') && !trashIdsInit.has(a.id) && !deletedAppIdsInit.has(a.id));

  // Merge persisted roster metadata (Special, Normal, Basic tiers & notes)
  const metaMapInit = getPersistedRosterMetadata();
  applicants.forEach(a => {
    if (!a || !a.id) return;
    const meta = metaMapInit[a.id];
    if (meta) {
      if (meta.editorTier) a.editorTier = meta.editorTier;
      if (meta.role) a.role = meta.role;
      if (meta.isManager !== undefined) a.isManager = meta.isManager;
      if (meta.adminDescription !== undefined && !a.adminDescription) a.adminDescription = meta.adminDescription;
      if (meta.status) a.status = meta.status;
      if (meta.isApproved !== undefined) a.isApproved = meta.isApproved;
    }
  });
  localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
  if (typeof window !== "undefined") window.applicants = applicants;

  const storedMsgs = localStorage.getItem(STORAGE_KEY_MSGS);
  messages = storedMsgs ? JSON.parse(storedMsgs) : [...DEFAULT_MESSAGES];
  messages = messages.filter(m => m && !["msg_1", "msg_2", "msg_3", "msg_4", "msg_5"].includes(m.id));
  localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(messages));

  // Asynchronously fetch latest permanent data from Server Disk & Supabase Cloud
  fetchRemotePortfolioData();
  fetchSupabaseCategories();
  fetchSupabaseVideos();
  fetchSupabaseApplicants();
  fetchSupabaseMessages();
  fetchSupabaseAgencyVault();

  // Set up live real-time listeners on Supabase
  if (globalSupabase) {
    try {
      globalSupabase
        .channel('realtime_live_chat')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, payload => {
          if (payload.eventType === 'INSERT') {
            const remote = payload.new;
            if (remote && !messages.some(m => m.id === remote.id)) {
              messages.push({
                id: remote.id,
                editorId: remote.editor_id,
                sender: remote.sender,
                senderName: remote.sender_name,
                text: remote.text,
                timestamp: remote.timestamp,
                timeStr: remote.time_str
              });
              localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(messages));
              if (typeof renderAdminConversation === 'function') renderAdminConversation();
              if (typeof renderEditorChatThread === 'function') renderEditorChatThread();
            }
          } else if (payload.eventType === 'DELETE') {
            const deletedId = payload.old?.id;
            if (deletedId) {
              messages = messages.filter(m => m.id !== deletedId);
              localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(messages));
              if (typeof renderAdminConversation === 'function') renderAdminConversation();
              if (typeof renderEditorChatThread === 'function') renderEditorChatThread();
            }
          }
        })
        .subscribe();

      globalSupabase
        .channel('realtime_applicants_tracker')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'applicants' }, () => {
          fetchSupabaseApplicants();
        })
        .subscribe();

      globalSupabase
        .channel('realtime_vault_tracker')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'applicants', filter: 'id=eq.__agency_system_vault__' }, () => {
          fetchSupabaseAgencyVault();
        })
        .subscribe();
    } catch (rtErr) {
      console.warn("Supabase realtime subscription notice:", rtErr);
    }
  }
}

function saveCategories() {
  localStorage.setItem(STORAGE_KEY_CATS, JSON.stringify(categories));
  syncAllCategoriesToSupabase();
  persistPortfolioToServer();
}

function saveVideos() {
  localStorage.setItem(STORAGE_KEY_VIDS, JSON.stringify(videos));
  syncAllVideosToSupabase();
  persistPortfolioToServer();
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  if (profile && Array.isArray(profile.agencyFolders)) {
    localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(profile.agencyFolders));
  }
  if (typeof window !== "undefined") window.profile = profile;
  persistPortfolioToServer();
  syncAgencyVaultToSupabase();
}

function saveApplicants() {
  applicants = applicants.filter(a => a && a.id !== "app_2" && a.id !== "app_3" && a.id !== '__agency_system_vault__' && !a.id.startsWith('__'));
  localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(applicants));
  if (typeof window !== "undefined") window.applicants = applicants;
  persistPortfolioToServer();
  if (typeof syncAllApplicantsToSupabase === 'function') {
    syncAllApplicantsToSupabase();
  }
}

function saveStoredMessages() {
  messages = messages.filter(m => m && !["msg_1", "msg_2", "msg_3", "msg_4", "msg_5"].includes(m.id));
  localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(messages));
}

function getStoredMessages() {
  const stored = localStorage.getItem(STORAGE_KEY_MSGS);
  return stored ? JSON.parse(stored) : [...DEFAULT_MESSAGES];
}

// Parse Instagram-style reply metadata from text payload
function parseMessageContent(rawText) {
  if (typeof rawText === "string" && rawText.startsWith('{"replyTo":')) {
    try {
      const parsed = JSON.parse(rawText);
      return {
        replyTo: parsed.replyTo || null,
        body: parsed.body || parsed.text || ""
      };
    } catch (e) {}
  }
  return { replyTo: null, body: rawText || "" };
}

// Convert direct URLs into clickable link badges (Google Drive, YouTube, Instagram)
function renderMessageBodyHtml(text) {
  if (!text) return "";
  const safe = escapeHtml(text);
  const urlRegex = /(https?:\/\/[^\s<]+)/gi;
  return safe.replace(urlRegex, (url) => {
    let icon = "🔗";
    let label = "Link";
    if (url.includes("drive.google.com")) {
      icon = "📁";
      label = "Google Drive Link";
    } else if (url.includes("youtube.com") || url.includes("youtu.be")) {
      icon = "▶";
      label = "YouTube Video / Reel";
    } else if (url.includes("instagram.com")) {
      icon = "📸";
      label = "Instagram Reel / Post";
    } else if (url.includes("canva.com")) {
      icon = "🎨";
      label = "Canva Portfolio";
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="chat-link-badge"><span>${icon} ${label} ↗</span></a>`;
  });
}

// Send Admin Message (with optional quoted reply)
function sendAdminMessage(editorId, text, replyToObj = null) {
  const all = getStoredMessages();
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' });

  let textPayload = text;
  if (replyToObj) {
    textPayload = JSON.stringify({
      replyTo: {
        id: replyToObj.id,
        sender: replyToObj.senderName || replyToObj.sender,
        text: (replyToObj.body || replyToObj.text || "").slice(0, 120)
      },
      body: text
    });
  }

  const newMsg = {
    id: "msg_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    editorId,
    sender: "admin",
    senderName: "GanaCuts Visuals (Admin)",
    text: textPayload,
    timestamp: Date.now(),
    timeStr
  };

  all.push(newMsg);
  messages = all;
  localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(all));
  syncMessageToSupabase(newMsg);
  return newMsg;
}

// Send Editor Message (with optional quoted reply)
function sendEditorMessage(editorId, text, senderName = "Editor", replyToObj = null) {
  const all = getStoredMessages();
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' });

  let textPayload = text;
  if (replyToObj) {
    textPayload = JSON.stringify({
      replyTo: {
        id: replyToObj.id,
        sender: replyToObj.senderName || replyToObj.sender,
        text: (replyToObj.body || replyToObj.text || "").slice(0, 120)
      },
      body: text
    });
  }

  const newMsg = {
    id: "msg_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    editorId,
    sender: "editor",
    senderName,
    text: textPayload,
    timestamp: Date.now(),
    timeStr
  };

  all.push(newMsg);
  messages = all;
  localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(all));
  syncMessageToSupabase(newMsg);
  return newMsg;
}

// Unsend / Delete Message (Instagram Style — removes locally and deletes from Supabase)
function deleteStoredMessage(msgId) {
  const all = getStoredMessages();
  const filtered = all.filter(m => m.id !== msgId);
  messages = filtered;
  localStorage.setItem(STORAGE_KEY_MSGS, JSON.stringify(filtered));

  if (globalSupabase) {
    globalSupabase.from('messages').delete().eq('id', msgId).then(() => {}).catch(() => {});
  }
  return filtered;
}

// Seen / Read Receipt Tracker (Instagram Style)
function markChatSeen(editorId, viewer) {
  if (!editorId || !viewer) return;
  try {
    localStorage.setItem(`gcv_seen_${editorId}_${viewer}`, Date.now().toString());
  } catch (e) {}
}

function getChatSeenTime(editorId, viewer) {
  if (!editorId || !viewer) return null;
  try {
    const val = localStorage.getItem(`gcv_seen_${editorId}_${viewer}`);
    return val ? parseInt(val, 10) : null;
  } catch (e) {
    return null;
  }
}

function formatSeenRelativeTime(ts) {
  if (!ts) return "now";
  const diffSec = Math.floor((Date.now() - ts) / 1000);
  if (diffSec < 45) return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  const d = new Date(ts);
  return d.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' });
}

if (typeof window !== "undefined") {
  window.getStoredMessages = getStoredMessages;
  window.parseMessageContent = parseMessageContent;
  window.renderMessageBodyHtml = renderMessageBodyHtml;
  window.sendAdminMessage = sendAdminMessage;
  window.sendEditorMessage = sendEditorMessage;
  window.deleteStoredMessage = deleteStoredMessage;
  window.markChatSeen = markChatSeen;
  window.getChatSeenTime = getChatSeenTime;
  window.formatSeenRelativeTime = formatSeenRelativeTime;
  window.saveApplicants = saveApplicants;
  window.saveStoredMessages = saveStoredMessages;
}

// Helpers
function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/);
  return (match && match[2].length === 11) ? match[2] : null;
}

function getThumbnail(video) {
  if (video.thumbnail && video.thumbnail.trim() !== "") return video.thumbnail;
  const ytId = extractYouTubeId(video.videoUrl);
  if (ytId) return `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
  return "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80";
}

function getCategoryName(catId) {
  const cat = categories.find(c => c.id === catId);
  return cat ? cat.name : "Portfolio Reel";
}

// Render Tools on Main Portfolio Page

// Smooth Drag-to-Scroll momentum controller for tools
function initSmoothToolsScroller() {
  const slider = document.getElementById("tools-row");
  if (!slider || slider._hasSmoothScroller) return;
  slider._hasSmoothScroller = true;

  let isDown = false;
  let startX;
  let scrollLeft;
  let velX = 0;
  let momentumID;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.style.cursor = 'grabbing';
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
    cancelAnimationFrame(momentumID);
  });

  slider.addEventListener('mouseleave', () => {
    if (!isDown) return;
    isDown = false;
    slider.style.cursor = 'grab';
    beginMomentum();
  });

  slider.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    slider.style.cursor = 'grab';
    beginMomentum();
  });

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    const prevScroll = slider.scrollLeft;
    slider.scrollLeft = scrollLeft - walk;
    velX = slider.scrollLeft - prevScroll;
  });

  function beginMomentum() {
    cancelAnimationFrame(momentumID);
    if (Math.abs(velX) > 0.5) {
      slider.scrollLeft += velX;
      velX *= 0.94;
      momentumID = requestAnimationFrame(beginMomentum);
    }
  }
}

// Render Tools on Main Portfolio Page with photos and ultra-smooth scrolling
function renderTools() {
  const toolsRow = document.getElementById("tools-row");
  if (!toolsRow) return;
  const tools = (profile && Array.isArray(profile.tools) && profile.tools.length > 0)
    ? profile.tools
    : DEFAULT_TOOLS;

  toolsRow.innerHTML = tools.map(t => {
    const toolImg = getToolImage(t);
    const tooltipText = t.name + (t.role ? ' — ' + t.role : '');
    return `
      <div class="tool-badge tool-badge-photo-only" title="${escapeHtml(tooltipText)}" style="border-color:${t.color ? t.color + '44' : 'rgba(18,18,20,0.12)'};">
        <img src="${toolImg}" alt="${escapeHtml(t.name)}" class="tool-photo-img" loading="eager" onerror="this.src=window.TOOL_LOGOS.default">
      </div>
    `;
  }).join('');

  initSmoothToolsScroller();
}

// Render Featured Curated Editors Spotlight on Main Website (Original Dark Card Theme)
function renderFeaturedEditors() {
  const container = document.getElementById("featured-editors-container");
  if (!container) return;
  const featured = (profile && Array.isArray(profile.featuredEditors)) ? profile.featuredEditors : [];
  if (featured.length === 0) {
    container.style.display = "none";
    return;
  }
  container.style.display = "block";
  const listEl = document.getElementById("featured-editors-list");
  if (!listEl) return;
  listEl.innerHTML = featured.map(fe => {
    const avatar = fe.avatarUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(fe.name || 'Editor') + '&backgroundColor=d94e28,3b82f6,10b981,8b5cf6,ec4899&fontSize=42';
    return `
      <div class="featured-editor-card" style="background:#18181c; border:1px solid rgba(255,255,255,0.09); border-radius:20px; padding:22px; box-shadow:0 14px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; gap:12px; transition:transform 0.25s ease;">
        <div style="display:flex; align-items:center; gap:14px;">
          <img src="${avatar}" alt="${escapeHtml(fe.name)}" style="width:50px; height:50px; border-radius:50%; object-fit:cover; border:2px solid var(--accent-orange); box-shadow:0 0 12px rgba(217,78,40,0.35);">
          <div>
            <h4 style="margin:0; font-size:16px; font-weight:800; color:#ffffff;">${escapeHtml(fe.name)}</h4>
            <span style="display:inline-block; font-size:11px; font-weight:700; color:#d94e28; background:rgba(217,78,40,0.15); padding:2px 8px; border-radius:9999px; margin-top:3px; border:1px solid rgba(217,78,40,0.25);">${escapeHtml(fe.roleTitle || 'Creative Video Editor')}</span>
          </div>
        </div>
        <p style="margin:0; font-size:13px; color:#a1a1aa; line-height:1.5;">${escapeHtml(fe.customBio || 'Core post-production artist at GanaCuts Visuals.')}</p>
      </div>
    `;
  }).join('');
}


// Render Entire Website
function renderPortfolio() {
  // 1. Profile Sync
  const navBrandEl = document.getElementById("nav-brand-name");
  if (navBrandEl) navBrandEl.textContent = "GANACUTS";
  const heroNameEl = document.getElementById("hero-name");
  if (heroNameEl) heroNameEl.textContent = profile.name || "GANACUTS VISUALS";
  const heroBadgeEl = document.getElementById("hero-badge");
  if (heroBadgeEl) heroBadgeEl.textContent = profile.badge || "POST-PRODUCTION & VISUALS";
  const heroTaglineEl = document.getElementById("hero-tagline");
  if (heroTaglineEl) heroTaglineEl.innerHTML = profile.tagline;
  const heroImgEl = document.getElementById("hero-profile-img");
  if (heroImgEl) heroImgEl.src = profile.photo;
  const heroWaEl = document.getElementById("hero-wa-btn");
  if (heroWaEl) heroWaEl.href = profile.waUrl;
  const navWaEl = document.getElementById("nav-wa-btn");
  if (navWaEl) navWaEl.href = profile.waUrl;
  const navHireBtn = document.getElementById("nav-hire-insta-btn");
  if (navHireBtn) navHireBtn.href = profile.instaUrl || DEFAULT_PROFILE.instaUrl;
  const heroInstaBtn = document.getElementById("hero-insta-btn");
  if (heroInstaBtn) heroInstaBtn.href = profile.instaUrl || DEFAULT_PROFILE.instaUrl;
  const footerInstaBtn = document.getElementById("footer-insta-btn");
  if (footerInstaBtn) footerInstaBtn.href = profile.instaUrl || DEFAULT_PROFILE.instaUrl;
  const modalInstaCta = document.getElementById("modal-insta-cta");
  if (modalInstaCta) modalInstaCta.href = profile.instaUrl || DEFAULT_PROFILE.instaUrl;

  // 1b. Dynamic Tools & Featured Team
  renderTools();
  renderFeaturedEditors();

  // 2. Sort categories
  categories.sort((a, b) => a.order - b.order);

  // 3. Render Navbar Links
  const navContainer = document.getElementById("dynamic-nav-links");
  if (navContainer) {
    navContainer.innerHTML = categories.map(cat => `
      <a href="#section-${cat.id}" class="nav-link">${cat.name}</a>
    `).join("");
  }

  // 4. Render Dynamic Category Sections
  const mainContainer = document.getElementById("dynamic-categories-container");
  if (!mainContainer) {
    // Safe exit if not on main portfolio page
    updateAdminUI();
    return;
  }
  
  if (categories.length === 0) {
    mainContainer.innerHTML = `
      <section class="category-stream-section">
        <div class="container">
          <div class="empty-cat-box">
            <h3>No categories created yet</h3>
            <p>Open Admin Studio to create your first video category.</p>
          </div>
        </div>
      </section>
    `;
    return;
  }

  mainContainer.innerHTML = categories.map((cat, idx) => {
    const isAltBg = idx % 2 === 1 ? "alt-bg" : "";
    const catVideos = videos.filter(v => v.categoryId === cat.id);
    const isVertical = cat.aspect === "9:16";

    const gridClass = isVertical 
      ? (catVideos.length <= 2 ? "reels-feed-grid col-2-layout" : "reels-feed-grid")
      : "long-form-feed-grid";

    const cardClass = isVertical ? "reel-frame-card" : "long-frame-card";

    let gridContent = "";
    if (catVideos.length === 0) {
      gridContent = `
        <div class="empty-cat-box" style="grid-column: 1 / -1;">
          No videos published in this category yet. Click <strong>Admin Studio</strong> to add reels.
        </div>
      `;
    } else {
      gridContent = catVideos.map(v => createFrameHTML(v, cardClass, cat)).join("");
    }

    return `
      <section class="category-stream-section ${isAltBg}" id="section-${cat.id}">
        <div class="container">
          <div class="${gridClass}" id="grid-${cat.id}">
            ${gridContent}
          </div>
        </div>
      </section>
    `;
  }).join("");

  // 5. Auto-play all muted videos and wire center play/pause toggle
  document.querySelectorAll(".reel-frame-card, .long-frame-card").forEach(card => {
    const id = card.getAttribute("data-id");
    const vid = card.querySelector("video.clean-native-video");
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }
    card.addEventListener("click", (e) => {
      if (e.target.closest(".center-play-pause-btn")) return;
      window.toggleCardVideoPlayPause(id, e);
    });
  });

  // 6. Update Admin UI
  updateAdminUI();
}

function sendYtMessage(iframe, func, args) {
  if (!iframe || !iframe.contentWindow) return;
  iframe.contentWindow.postMessage(JSON.stringify({
    event: 'command',
    func: func,
    args: args || []
  }), '*');
}

window.cardSoundStates = window.cardSoundStates || {};
window.cardPlayStates = window.cardPlayStates || {};

function createFrameHTML(v, cardClass, cat) {
  const ytId = extractYouTubeId(v.videoUrl);
  const origin = (window.location.origin && window.location.origin !== "null") ? window.location.origin : "https://ganacutsvisuals.vercel.app";
  const mediaMarkup = ytId
    ? `<div class="clean-yt-crop-box">
         <iframe
           id="yt-player-${v.id}"
           src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(origin)}"
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
           loading="eager">
         </iframe>
       </div>`
    : `<video class="clean-native-video" src="${v.videoUrl}" poster="${getThumbnail(v)}" autoplay muted loop playsinline webkit-playsinline preload="auto"></video>`;

  return `
    <div class="${cardClass}" data-id="${v.id}" id="card-${v.id}">
      ${mediaMarkup}
      <div class="reel-overlay">
        <button type="button" class="center-play-pause-btn" id="center-pp-${v.id}" onclick="toggleCardVideoPlayPause('${v.id}', event)" title="Pause / Play" aria-label="Pause or Play Video">
          <span class="center-pp-icon" id="pp-icon-${v.id}">⏸</span>
        </button>
        <div class="reel-info-bottom">
          <h4 class="reel-title">${v.title}</h4>
        </div>
      </div>
    </div>
  `;
}

// In-Card Instant Player Play / Pause Toggle Function
window.toggleCardVideoPlayPause = function(id, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const card = document.getElementById(`card-${id}`);
  if (!card) return;

  const nativeVid = card.querySelector("video");
  const ytIframe = card.querySelector("iframe");
  const ppIcon = card.querySelector(`#pp-icon-${id}`);

  if (nativeVid) {
    if (nativeVid.paused) {
      nativeVid.muted = true;
      nativeVid.play().catch(() => {});
      card.classList.remove("is-paused");
      if (ppIcon) ppIcon.textContent = "⏸";
    } else {
      nativeVid.pause();
      card.classList.add("is-paused");
      if (ppIcon) ppIcon.textContent = "▶";
    }
    return;
  }

  if (ytIframe && ytIframe.contentWindow) {
    window.cardPlayStates = window.cardPlayStates || {};
    if (window.cardPlayStates[id] === "paused") {
      sendYtMessage(ytIframe, "playVideo");
      window.cardPlayStates[id] = "playing";
      card.classList.remove("is-paused");
      if (ppIcon) ppIcon.textContent = "⏸";
    } else {
      sendYtMessage(ytIframe, "pauseVideo");
      window.cardPlayStates[id] = "paused";
      card.classList.add("is-paused");
      if (ppIcon) ppIcon.textContent = "▶";
    }
  }
};

// In-Card Instant Player
function playVideoInCard(id, card, startUnmuted = false) {
  const video = videos.find(v => v.id === id);
  if (!video) return;

  if (currentlyPlayingCardId && currentlyPlayingCardId !== id) {
    stopCardVideo(currentlyPlayingCardId);
  }

  const existingContainer = card.querySelector(".active-video-container");
  if (existingContainer) {
    window.toggleCardVideoPlayPause(id);
    return;
  }

  currentlyPlayingCardId = id;
  window.cardSoundStates = window.cardSoundStates || {};
  const isMuted = startUnmuted ? false : (window.cardSoundStates[id] !== false);
  window.cardSoundStates[id] = isMuted;

  const ytId = extractYouTubeId(video.videoUrl);
  const container = document.createElement("div");
  container.className = "active-video-container";

  const origin = (window.location.origin && window.location.origin !== "null") ? window.location.origin : "https://ganacutsvisuals.vercel.app";

  if (ytId) {
    const ytSrc = `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(origin)}`;

    container.innerHTML = `
      <div class="video-fast-loader" id="loader-${id}">
        <div class="fast-spin-ring"></div>
        <span class="fast-spin-text">Buffering...</span>
      </div>
      <div class="clean-yt-crop-box">
        <iframe 
          id="yt-player-${id}"
          src="${ytSrc}" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen
          loading="eager"
          importance="high">
        </iframe>
      </div>
      <div class="video-control-overlay">
        <div class="video-control-top">
          <button type="button" class="speaker-top-btn ${!isMuted ? 'is-unmuted' : ''}" id="sound-btn-${id}" onclick="toggleCardVideoSound('${id}', event)" title="${!isMuted ? 'Mute Audio' : 'Unmute Audio'}" aria-label="Toggle Sound">
            <svg class="sound-icon-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ${!isMuted ? 'style="display:none;"' : ''}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
            <svg class="sound-icon-unmuted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ${isMuted ? 'style="display:none;"' : ''}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            <span class="sound-label">${!isMuted ? 'Sound ON' : 'Sound OFF'}</span>
          </button>
          <div class="video-control-top-actions">
            <button type="button" class="ctrl-btn play-pause-btn" id="ctrl-pp-${id}" onclick="toggleCardVideoPlayPause('${id}', event)" title="Pause / Play Video" aria-label="Pause Video" style="background:rgba(0,0,0,0.7); color:#ffffff; font-weight:700; font-size:12px;">
              <span id="pp-icon-${id}">⏸</span>
            </button>
            <button type="button" class="ctrl-btn" onclick="openCinemaModal('${id}')" title="Full Cinema View" aria-label="Expand">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
            </button>
            <button type="button" class="ctrl-btn" onclick="stopCardVideo('${id}')" title="Close Video" aria-label="Close">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
        <div class="video-control-bottom">
          <span class="playing-badge" id="playing-badge-${id}" onclick="toggleCardVideoPlayPause('${id}', event)" style="cursor:pointer;" title="Click to Pause/Play">▶ Playing</span>
          <button type="button" class="ctrl-btn-cinema-text" onclick="openCinemaModal('${id}')" style="background:rgba(0,0,0,0.65); border:1px solid rgba(255,255,255,0.18); color:#cbd5e1; font-size:10.5px; padding:4px 10px; border-radius:12px; cursor:pointer;">
            Cinema View ⛶
          </button>
        </div>
      </div>
    `;

    const iframe = container.querySelector("iframe");
    if (iframe) {
      iframe.onload = () => {
        const loader = container.querySelector(".video-fast-loader");
        if (loader) {
          loader.style.opacity = "0";
          setTimeout(() => loader.remove(), 250);
        }
        if (!isMuted) {
          setTimeout(() => {
            sendYtMessage(iframe, "unMute");
            sendYtMessage(iframe, "setVolume", [100]);
          }, 350);
        }
      };
      setTimeout(() => {
        const loader = container.querySelector(".video-fast-loader");
        if (loader) loader.remove();
      }, 3500);
    }
  } else {
    // Native <video> handling
    container.innerHTML = `
      <div class="video-fast-loader" id="loader-${id}">
        <div class="fast-spin-ring"></div>
        <span class="fast-spin-text">Buffering...</span>
      </div>
      <video class="clean-native-video" src="${video.videoUrl}" autoplay playsinline webkit-playsinline ${isMuted ? 'muted' : ''} loop preload="auto"></video>
      <div class="video-control-overlay">
        <div class="video-control-top">
          <button type="button" class="speaker-top-btn ${!isMuted ? 'is-unmuted' : ''}" id="sound-btn-${id}" onclick="toggleCardVideoSound('${id}', event)" title="${!isMuted ? 'Mute Audio' : 'Unmute Audio'}" aria-label="Toggle Sound">
            <svg class="sound-icon-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ${!isMuted ? 'style="display:none;"' : ''}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
            <svg class="sound-icon-unmuted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" ${isMuted ? 'style="display:none;"' : ''}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            <span class="sound-label">${!isMuted ? 'Sound ON' : 'Sound OFF'}</span>
          </button>
          <div class="video-control-top-actions">
            <button type="button" class="ctrl-btn play-pause-btn" id="ctrl-pp-${id}" onclick="toggleCardVideoPlayPause('${id}', event)" title="Pause / Play Video" aria-label="Pause Video" style="background:rgba(0,0,0,0.7); color:#ffffff; font-weight:700; font-size:12px;">
              <span id="pp-icon-${id}">⏸</span>
            </button>
            <button type="button" class="ctrl-btn" onclick="openCinemaModal('${id}')" title="Full Cinema View" aria-label="Expand">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
            </button>
            <button type="button" class="ctrl-btn" onclick="stopCardVideo('${id}')" title="Close Video" aria-label="Close">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
        <div class="video-control-bottom">
          <span class="playing-badge" id="playing-badge-${id}" onclick="toggleCardVideoPlayPause('${id}', event)" style="cursor:pointer;" title="Click to Pause/Play">▶ Playing</span>
          <button type="button" class="ctrl-btn-cinema-text" onclick="openCinemaModal('${id}')" style="background:rgba(0,0,0,0.65); border:1px solid rgba(255,255,255,0.18); color:#cbd5e1; font-size:10.5px; padding:4px 10px; border-radius:12px; cursor:pointer;">
            Cinema View ⛶
          </button>
        </div>
      </div>
    `;

    const vid = container.querySelector("video");
    if (vid) {
      vid.onplaying = () => {
        const loader = container.querySelector(".video-fast-loader");
        if (loader) loader.remove();
      };
      const p = vid.play();
      if (p !== undefined) p.catch(() => {});
    }
  }

  // Allow clicking on video area to toggle play / pause (with stopPropagation)
  container.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.closest(".speaker-top-btn") || e.target.closest(".ctrl-btn") || e.target.closest(".ctrl-btn-cinema-text")) {
      return;
    }
    window.toggleCardVideoPlayPause(id, e);
  });

  card.appendChild(container);
}

window.stopCardVideo = function(id) {
  const card = document.getElementById(`card-${id}`);
  if (card) {
    const container = card.querySelector(".active-video-container");
    if (container) {
      const vid = container.querySelector("video");
      if (vid) {
        vid.pause();
        vid.src = "";
        vid.load();
      }
      container.remove();
    }
  }
  if (currentlyPlayingCardId === id) currentlyPlayingCardId = null;
};

// Cinema Modal
window.openCinemaModal = function(id) {
  const video = videos.find(v => v.id === id);
  if (!video) return;

  if (currentlyPlayingCardId) stopCardVideo(currentlyPlayingCardId);

  const cat = categories.find(c => c.id === video.categoryId);
  const isLongForm = cat && cat.aspect === "16:9";

  const modal = document.getElementById("video-modal");
  if (!modal) return;
  const card = modal.querySelector(".modal-card");
  const playerWrapper = document.getElementById("modal-player-wrapper");
  const titleEl = document.getElementById("modal-title");
  const categoryEl = document.getElementById("modal-category");
  const waCta = document.getElementById("modal-wa-cta");
  const instaCta = document.getElementById("modal-insta-cta");

  if (card) {
    if (isLongForm) card.classList.add("wide");
    else card.classList.remove("wide");
  }

  if (titleEl) titleEl.textContent = video.title;
  if (categoryEl) categoryEl.textContent = getCategoryName(video.categoryId);
  if (waCta) waCta.href = `https://wa.me/917075081947?text=Hi%20Ganesh,%20I%20like%20this%20edit:%20"${encodeURIComponent(video.title)}".%20I%20would%20like%20to%20hire%20you%20for%20a%20video%20editing%20project.`;
  if (instaCta) instaCta.href = profile.instaUrl || "https://www.instagram.com/desimadhurivibes?fqnt=MWd1d3Q5bXhzOHZ1dw==";

  const ytId = extractYouTubeId(video.videoUrl);
  if (ytId) {
    playerWrapper.innerHTML = `
      <div class="clean-yt-crop-box" style="top:-55px; height:calc(100% + 110px); pointer-events:auto;">
        <iframe 
          src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&controls=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>
      </div>
    `;
  } else {
    playerWrapper.innerHTML = `
      <video controls autoplay playsinline webkit-playsinline style="width:100%;height:100%;object-fit:contain;" preload="auto">
        <source src="${video.videoUrl}" type="video/mp4">
      </video>
    `;
    const mVid = playerWrapper.querySelector("video");
    if (mVid) {
      const p = mVid.play();
      if (p !== undefined) p.catch(() => {});
    }
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
};

function closeCinemaModal() {
  const modal = document.getElementById("video-modal");
  const playerWrapper = document.getElementById("modal-player-wrapper");
  if (modal) modal.classList.remove("active");
  if (playerWrapper) {
    const vid = playerWrapper.querySelector("video");
    if (vid) {
      vid.pause();
      vid.src = "";
      vid.load();
    }
    playerWrapper.innerHTML = "";
  }
  document.body.style.overflow = "";
}

// ==========================================================================
// ADMIN DASHBOARD & APPLICANTS MANAGEMENT
// ==========================================================================

function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function updateAdminUI() {
  const totalCats = categories.length;
  const totalVids = videos.length;
  const totalApps = applicants.length;
  const pendingApps = applicants.filter(a => a.status === "pending").length;
  const selectedApps = applicants.filter(a => a.status === "selected").length;
  const trialApps = applicants.filter(a => a.status === "trial").length;

  safeSetText("stat-total-categories", totalCats);
  safeSetText("stat-total-videos", totalVids);
  safeSetText("stat-total-applicants", `${totalApps} Total`);
  safeSetText("stat-selected-count", `${selectedApps} Selected`);
  safeSetText("dash-category-count", totalCats);
  safeSetText("dash-video-count", totalVids);
  safeSetText("dash-applicants-badge", totalApps);
  safeSetText("dash-applicants-total", totalApps);
  safeSetText("dash-sheet-badge", `${selectedApps} Selected`);
  safeSetText("cta-sheet-selected-count", selectedApps);
  safeSetText("cta-app-count", pendingApps);
  safeSetText("dash-list-count", totalVids);

  safeSetText("sheet-kpi-selected", selectedApps);
  safeSetText("sheet-kpi-total", totalApps);
  safeSetText("sheet-kpi-trial", trialApps);
  safeSetText("sheet-kpi-pending", pendingApps);
  safeSetText("sheet-count-all", totalApps);
  safeSetText("sheet-count-selected", selectedApps);
  safeSetText("sheet-count-trial", trialApps);
  safeSetText("sheet-count-pending", pendingApps);

  // Video select
  const catSelect = document.getElementById("dash-video-category");
  if (catSelect) {
    catSelect.innerHTML = categories.map((c, i) => `
      <option value="${c.id}">${i + 1}. ${c.name} (${c.aspect})</option>
    `).join("");
  }

  // Profile Settings Form fields sync
  const profNameInput = document.getElementById("profile-name");
  if (profNameInput) profNameInput.value = profile.name || "GANACUTS VISUALS";
  const profBadgeInput = document.getElementById("profile-badge");
  if (profBadgeInput) profBadgeInput.value = profile.badge || "POST-PRODUCTION & VISUALS";
  const profTaglineInput = document.getElementById("profile-tagline");
  if (profTaglineInput) profTaglineInput.value = profile.tagline || "";
  const profPhotoInput = document.getElementById("profile-photo-url");
  if (profPhotoInput) profPhotoInput.value = profile.photo || "assets/logo.jpg";
  const profWaInput = document.getElementById("profile-wa-url");
  if (profWaInput) profWaInput.value = profile.waUrl || "";
  const profInstaInput = document.getElementById("profile-insta-url");
  if (profInstaInput) profInstaInput.value = profile.instaUrl || "https://www.instagram.com/desimadhurivibes?fqnt=MWd1d3Q5bXhzOHZ1dw==";

  renderCategoriesManager();
  renderVideosManager();
  renderApplicantsManager();
  renderAgencySheet();
  safeSetText("dash-trash-badge", (trashApplicants || []).length);
  safeSetText("trash-total-count", (trashApplicants || []).length);
  if (typeof renderTrashManager === 'function') renderTrashManager();
  if (typeof renderAdminFolders === 'function') renderAdminFolders();
  if (typeof renderAdminToolsList === 'function') renderAdminToolsList();
  if (typeof renderAdminFeaturedEditorsList === 'function') renderAdminFeaturedEditorsList();
  if (typeof renderAdminPracticeTasksTable === 'function') renderAdminPracticeTasksTable();
  if (typeof renderAdminClientProjectsTable === 'function') renderAdminClientProjectsTable();
  if (typeof renderAdminSubmissionsQueue === 'function') renderAdminSubmissionsQueue();
  if (typeof renderAdminChatUsers === 'function') renderAdminChatUsers();
}

// =========================================================================
// VIDEO EDITOR TEAM ROSTER & PHASE SECTIONS (ADMIN EXCLUSIVE)
// Divided Phases: ⭐ Special Editors | 💼 Normal Editors | 🔰 Basic Editors
// Private Admin Description & Gemini AI Profile & Email Automation
// =========================================================================

let currentRosterTierFilter = "all";
let currentRosterViewMode = "grouped"; // "grouped" = Divided Phase Sections; "flat" = Single List
let currentRosterSearchQuery = "";
let currentEmailEditor = null;

// Roster View Mode Switcher
window.toggleRosterViewMode = function(mode) {
  currentRosterViewMode = mode;
  const btnGrouped = document.getElementById("btn-view-grouped");
  const btnFlat = document.getElementById("btn-view-flat");
  if (btnGrouped) {
    btnGrouped.classList.toggle("active", mode === "grouped");
    btnGrouped.style.background = mode === "grouped" ? "#ffffff" : "transparent";
    btnGrouped.style.color = mode === "grouped" ? "#121214" : "#5a5a62";
  }
  if (btnFlat) {
    btnFlat.classList.toggle("active", mode === "flat");
    btnFlat.style.background = mode === "flat" ? "#ffffff" : "transparent";
    btnFlat.style.color = mode === "flat" ? "#121214" : "#5a5a62";
  }
  renderApplicantsManager();
};

// Filter Roster by Tier Tab
window.filterApplicantsByTier = function(tier) {
  currentRosterTierFilter = tier;
  document.querySelectorAll(".tier-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tier") === tier);
  });
  renderApplicantsManager();
};

// Roster Search Handler
window.handleRosterSearch = function(query) {
  currentRosterSearchQuery = (query || "").trim().toLowerCase();
  renderApplicantsManager();
};

// Save Private Admin Description
window.saveApplicantDescription = async function(id) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;
  const textarea = document.getElementById(`admin-desc-${id}`);
  if (textarea) {
    app.adminDescription = textarea.value.trim();
    saveRosterMetadataItem(id, { adminDescription: app.adminDescription });
    saveApplicants();
    if (window.syncApplicantToSupabase) {
      await window.syncApplicantToSupabase(app);
    }
    syncAgencyVaultToSupabase();
    showToast(`✓ Saved private description for ${app.name}`);
  }
};

// Update Applicant Role (Editor vs Manager with Admin Access)
window.updateApplicantRole = async function(id, newRole) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;
  app.role = newRole;
  app.isManager = (newRole === 'manager');
  saveRosterMetadataItem(id, { role: newRole, isManager: app.isManager });
  saveApplicants();
  if (window.syncApplicantToSupabase) {
    await window.syncApplicantToSupabase(app);
  }
  syncAgencyVaultToSupabase();
  if (newRole === 'manager') {
    showToast(`👑 Assigned ${app.name} as Agency Manager! They now have full Admin Studio dashboard access.`);
  } else {
    showToast(`✓ Updated ${app.name} role to Editor.`);
  }
  renderApplicantsManager();
};

window.updateApplicantTier = async function(id, newTier) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;
  app.editorTier = newTier;
  // If placed in an active editing phase (special, normal, basic), permanently approve them!
  if (['special', 'normal', 'basic'].includes(newTier)) {
    app.isApproved = true;
    if (app.status === 'pending') {
      app.status = 'selected';
    }
  }
  saveRosterMetadataItem(id, {
    editorTier: newTier,
    isApproved: app.isApproved,
    status: app.status
  });
  saveApplicants();
  if (window.syncApplicantToSupabase) {
    await window.syncApplicantToSupabase(app);
  }
  if (globalSupabase) {
    try {
      await globalSupabase.from('applicants').update({
        editor_tier: newTier,
        is_approved: app.isApproved,
        status: app.status
      }).eq('id', id);
    } catch (e) {}
  }
  syncAgencyVaultToSupabase();
  const tierLabels = { special: "⭐ Special Editor", normal: "💼 Normal Editor", basic: "🔰 Basic Editor" };
  showToast(`✓ ${app.name} updated to ${tierLabels[newTier] || newTier}`);
  renderApplicantsManager();
};

// Apply AI Recommended Tier
window.applyAiRecommendedTier = async function(id, recommendedTier) {
  const validTier = ['special', 'normal', 'basic'].includes(recommendedTier) ? recommendedTier : 'normal';
  await window.updateApplicantTier(id, validTier);
};

// ==========================================
// GOOGLE GEMINI AI BACKEND INTEGRATION
// Exclusively operates via serverless /api/ai using process.env.GEMINI_API_KEY.
// Zero API keys are stored in client JavaScript or browser localStorage.
// ==========================================

window.executeUniversalGemini = async function(action, payload = {}) {
  const endpoints = [
    "/api/ai",
    "https://editingagencyportfolio.vercel.app/api/ai"
  ];

  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...payload })
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        if (data && data.success) return data;
        if (data && data.error) {
          throw new Error(data.error);
        }
      } else {
        const txt = await res.text();
        throw new Error(`HTTP ${res.status}: ${txt.slice(0, 100)}`);
      }
    } catch (err) {
      lastError = err;
      console.warn(`AI endpoint ${endpoint} notice:`, err.message || err);
    }
  }

  throw (lastError || new Error("Backend Gemini AI engine is currently unreachable."));
};

// Trigger Gemini AI Profile Analysis for Single Editor
window.triggerGeminiEditorAnalysis = async function(id) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;

  const btn = document.getElementById(`btn-ai-analyze-${id}`);
  if (btn) {
    btn.innerHTML = `<span style="display:inline-block; animation:spin 1s linear infinite;">⏳</span> Analyzing...`;
    btn.disabled = true;
  }

  // Capture latest description from textarea if typed
  const descEl = document.getElementById(`admin-desc-${id}`);
  if (descEl) app.adminDescription = descEl.value.trim();

  try {
    const data = await window.executeUniversalGemini('analyze_editor', {
      editor: app,
      adminDescription: app.adminDescription || ''
    });
    if (!data.success || !data.analysis) throw new Error(data.error || 'Gemini AI analysis failed');

    app.aiAnalysis = data.analysis;
    saveApplicants();
    if (window.syncApplicantToSupabase) {
      await window.syncApplicantToSupabase(app);
    }
    showToast(`✨ Gemini AI analysis complete for ${app.name}! Score: ${data.analysis.rating}/100`);
    renderApplicantsManager();
  } catch (err) {
    console.error('Gemini analysis error:', err);
    alert('Gemini AI Analysis: ' + (err.message || err));
    if (btn) {
      btn.innerHTML = `<span>✨ AI Analysis</span>`;
      btn.disabled = false;
    }
  }
};

// Batch Gemini Analysis across all editors
window.runBatchGeminiAnalysis = async function() {
  if (!applicants || applicants.length === 0) {
    alert("No editors in roster to analyze.");
    return;
  }
  if (!confirm(`Analyze all ${applicants.length} editors with Google Gemini AI?\nThis evaluates tools, portfolio, and your admin notes to suggest optimal phases.`)) {
    return;
  }

  showToast(`🤖 Starting Gemini AI batch analysis for ${applicants.length} editors...`);
  let analyzed = 0;

  for (let i = 0; i < applicants.length; i++) {
    const app = applicants[i];
    try {
      const data = await window.executeUniversalGemini('analyze_editor', {
        editor: app,
        adminDescription: app.adminDescription || ''
      });
      if (data.success && data.analysis) {
        app.aiAnalysis = data.analysis;
        analyzed++;
      }
    } catch (e) {
      console.warn('Batch AI error for', app.name, e);
    }
  }

  saveApplicants();
  if (typeof syncAllApplicantsToSupabase === 'function') syncAllApplicantsToSupabase();
  showToast(`✨ Batch analysis complete! Evaluated ${analyzed} editors.`);
  renderApplicantsManager();
};

// Direct Gmail Modal & AI Email Drafter
window.openDirectGmailModal = function(id) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;
  currentEmailEditor = app;

  const modal = document.getElementById("admin-gmail-ai-modal");
  const avatar = document.getElementById("gmail-modal-avatar");
  const nameEl = document.getElementById("gmail-modal-editor-name");
  const subEl = document.getElementById("gmail-modal-editor-sub");
  const emailInput = document.getElementById("gmail-modal-to-email");
  const tierBadge = document.getElementById("gmail-modal-tier-badge");
  const notesInput = document.getElementById("gmail-modal-custom-notes");
  const subjectInput = document.getElementById("gmail-modal-subject");
  const bodyInput = document.getElementById("gmail-modal-body");

  if (avatar) avatar.src = getEditorAvatarSrc(app);
  if (nameEl) nameEl.textContent = app.name || "Editor";
  if (subEl) subEl.textContent = `${app.specialization || 'Video Editing'} • Rate: ${app.rate || 'Standard'}`;
  if (emailInput) emailInput.value = app.email || "";
  if (notesInput) notesInput.value = "";

  const tier = app.editorTier || (app.status === 'selected' ? 'special' : (app.status === 'trial' ? 'normal' : 'basic'));
  if (tierBadge) {
    tierBadge.className = `phase-tier-badge phase-${tier}`;
    tierBadge.textContent = tier === 'special' ? '⭐ Special Editor' : (tier === 'basic' ? '🔰 Basic Editor' : '💼 Normal Editor');
  }

  // Pre-fill initial subject and body
  if (subjectInput) subjectInput.value = `GanaCuts Visuals: Video Project Collaboration (${app.name})`;
  if (bodyInput) {
    bodyInput.value = `Hi ${app.name},\n\nI hope you're doing well.\n\nWe reviewed your portfolio and editing work at GanaCuts Visuals and wanted to discuss upcoming commercial video editing opportunities.\n\nPlease let me know your availability for this week so we can coordinate footage delivery.\n\nBest regards,\n\nFounder & Creative Director | GanaCuts Visuals\ndesignsbygani@gmail.com`;
  }

  updateMailtoLink();
  if (modal) modal.style.display = "flex";
};

window.closeDirectGmailModal = function() {
  const modal = document.getElementById("admin-gmail-ai-modal");
  if (modal) modal.style.display = "none";
  currentEmailEditor = null;
};

window.draftEmailWithPreset = async function(preset) {
  if (!currentEmailEditor) return;
  const btn = document.getElementById("btn-generate-ai-email");
  if (btn) {
    btn.innerHTML = `<span style="display:inline-block; animation:spin 1s linear infinite;">⏳</span> Drafting with AI...`;
    btn.disabled = true;
  }

  const customNotes = document.getElementById("gmail-modal-custom-notes")?.value || '';

  try {
    const data = await window.executeUniversalGemini('draft_email', {
      editor: currentEmailEditor,
      purpose: preset,
      customNotes: customNotes
    });
    if (!data.success || !data.email) throw new Error(data.error || 'Failed to generate email');

    const subjectInput = document.getElementById("gmail-modal-subject");
    const bodyInput = document.getElementById("gmail-modal-body");
    if (subjectInput && data.email?.subject) subjectInput.value = data.email.subject;
    if (bodyInput && data.email?.body) bodyInput.value = data.email.body;

    updateMailtoLink();
    showToast("✨ AI email drafted with Gemini!");
  } catch (err) {
    alert("AI Email Drafter: " + (err.message || err));
  } finally {
    if (btn) {
      btn.innerHTML = `<span>✨ Generate with Gemini AI</span>`;
      btn.disabled = false;
    }
  }
};

window.generateAiEmailNow = function() {
  const notes = document.getElementById("gmail-modal-custom-notes")?.value || 'Commercial Project Assignment';
  window.draftEmailWithPreset(notes);
};

window.openGmailComposeNow = function() {
  const toEmail = document.getElementById("gmail-modal-to-email")?.value.trim();
  const subject = document.getElementById("gmail-modal-subject")?.value.trim() || '';
  const body = document.getElementById("gmail-modal-body")?.value.trim() || '';

  if (!toEmail) {
    alert("Please enter the editor's Gmail / email address.");
    return;
  }

  if (currentEmailEditor && toEmail !== currentEmailEditor.email) {
    currentEmailEditor.email = toEmail;
    saveApplicants();
  }

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(toEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(gmailUrl, '_blank');
  showToast(`🚀 Opening Gmail compose to ${toEmail}...`);
};

window.copyEmailDraft = function() {
  const subject = document.getElementById("gmail-modal-subject")?.value.trim() || '';
  const body = document.getElementById("gmail-modal-body")?.value.trim() || '';
  const fullText = `Subject: ${subject}\n\n${body}`;
  navigator.clipboard.writeText(fullText).then(() => {
    showToast("📋 Email draft copied to clipboard!");
  }).catch(() => {
    alert("Copied to clipboard!");
  });
};

function updateMailtoLink() {
  const toEmail = document.getElementById("gmail-modal-to-email")?.value.trim() || '';
  const subject = document.getElementById("gmail-modal-subject")?.value.trim() || '';
  const body = document.getElementById("gmail-modal-body")?.value.trim() || '';
  const link = document.getElementById("gmail-mailto-link");
  if (link) {
    link.href = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}

// Render Single Applicant Card Helper
function renderSingleApplicantCard(app) {
  const statusClass = (app.status || 'pending').toLowerCase();
  const tier = app.editorTier || 'normal';
  const isManager = app.role === 'manager' || app.isManager === true;

  let tierBadge = `<span class="phase-tier-badge phase-normal">💼 Normal Editor</span>`;
  if (tier === 'special') tierBadge = `<span class="phase-tier-badge phase-special">⭐ Special Editor</span>`;
  else if (tier === 'basic') tierBadge = `<span class="phase-tier-badge phase-basic">🔰 Basic Editor</span>`;

  const managerBadge = isManager
    ? `<span class="manager-badge" style="background:linear-gradient(135deg, #f59e0b, #d97706); color:#fff; font-size:10px; font-weight:800; padding:2px 7px; border-radius:6px; box-shadow:0 2px 8px rgba(245,158,11,0.35);">👑 MANAGER</span>`
    : '';

  const avatarSrc = getEditorAvatarSrc(app);

  return `
    <div class="applicant-card" id="app-card-${app.id}" style="background:#ffffff; border:1px solid var(--border-subtle); color:#121214; border-radius:16px; padding:16px 20px; margin-bottom:16px; box-shadow:0 4px 16px rgba(18,18,20,0.03);">
      <div class="applicant-top-bar" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="position:relative; width:48px; height:48px; flex-shrink:0;">
            <img src="${avatarSrc}" alt="${escapeHtml(app.name)}" onerror="this.onerror=null;this.src='https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(app.name)}'" class="roster-avatar-circle" style="width:48px; height:48px; border-radius:50%; object-fit:cover; border:2px solid var(--accent-orange); box-shadow:0 0 12px rgba(217,78,40,0.25); display:block;">
          </div>
          <div class="applicant-name-group" style="display:flex; flex-direction:column; gap:3px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="applicant-name" style="font-size:15.5px; font-weight:800; color:#121214;">${escapeHtml(app.name)}</span>
              ${managerBadge}
              ${tierBadge}
              <span class="status-badge ${statusClass}">${escapeHtml(app.status || 'pending')}</span>
              <span style="font-size:10.5px; background:rgba(18,18,20,0.05); border:1px solid var(--border-subtle); padding:2px 7px; border-radius:6px; color:#5a5a62;">PIN: ${escapeHtml(app.password || '1234')}</span>
            </div>
            <span style="font-size:11px; color:#5a5a62;">📍 ${escapeHtml(app.city || 'Remote')} • 📞 ${escapeHtml(app.phone || 'Google Account')} • ✉️ ${escapeHtml(app.email || 'No email')}</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="applied-date" style="font-size:11.5px; color:#888894;">${escapeHtml(app.appliedAt || 'Recently Applied')}</span>
        </div>
      </div>

      <div class="applicant-details-grid" style="margin-top:12px;">
        <div class="applicant-detail-item">
          <strong style="color:#121214;">Location & Contact</strong>
          <span style="color:#5a5a62;">📍 ${app.city || 'Remote'} • 📞 ${app.phone || 'Google Account'}</span>
        </div>
        <div class="applicant-detail-item">
          <strong style="color:#121214;">Specialization & Tools</strong>
          <span style="color:#5a5a62;">🎬 ${escapeHtml(app.specialization || 'Video Editing')} ${app.tools ? `(${escapeHtml(app.tools)})` : '<span style="color:#d97706; font-style:italic;">(Profile not edited yet - no tools added)</span>'}</span>
        </div>
        <div class="applicant-detail-item">
          <strong style="color:#121214;">Languages Known</strong>
          <span style="color:${app.languages ? '#10b981' : '#71717a'}; font-weight:${app.languages ? '700' : '400'};">🗣️ ${app.languages ? escapeHtml(app.languages) : '<em style="color:#71717a;">Not specified yet (waiting for editor to edit profile)</em>'}</span>
        </div>
        <div class="applicant-detail-item">
          <strong style="color:#121214;">Expected Rate per reel/video</strong>
          <span style="color:#5a5a62;">💰 ${app.rate ? escapeHtml(app.rate) : '<em style="color:#71717a;">Not specified</em>'}</span>
        </div>
      </div>

      <!-- NEW MEMBER PENDING APPROVAL BAR -->
      <div id="pending-banner-${app.id}" style="display:${(app.status === 'pending' || app.isApproved === false) ? 'flex' : 'none'}; background:rgba(245,158,11,0.1); border:1.5px solid rgba(245,158,11,0.35); border-radius:10px; padding:10px 14px; margin-top:12px; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:18px;">⏳</span>
          <div>
            <strong style="color:#d97706; font-size:12.5px;">New Member Awaiting Approval</strong>
            <div style="font-size:11px; color:#5a5a62;">Review editor details and approve into an active editing phase:</div>
          </div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="primary-btn" onclick="approveNewMember('${app.id}', 'normal')" style="background:#10b981; border:none; padding:5px 12px; font-size:11px; font-weight:700; color:#ffffff; box-shadow:0 2px 8px rgba(16,185,129,0.25);">✅ Approve (Normal)</button>
          <button type="button" class="primary-btn" onclick="approveNewMember('${app.id}', 'special')" style="background:#d97706; border:none; padding:5px 12px; font-size:11px; font-weight:700; color:#ffffff; box-shadow:0 2px 8px rgba(217,119,6,0.25);">⭐ Special Phase</button>
          <button type="button" class="primary-btn" onclick="approveNewMember('${app.id}', 'basic')" style="background:#6d28d9; border:none; padding:5px 12px; font-size:11px; font-weight:700; color:#ffffff; box-shadow:0 2px 8px rgba(109,40,217,0.25);">🔰 Basic Phase</button>
          <button type="button" class="delete-btn" onclick="moveApplicantToTrash('${app.id}')" style="padding:5px 10px; font-size:11px;" title="Reject and move to Recycle Bin">🗑️ Reject</button>
        </div>
      </div>

      <!-- Private Admin Notes / Description Box (Confidential) -->
      <div class="admin-private-desc-box" style="background:#faf8f5; border:1px solid var(--border-subtle); padding:10px 14px; border-radius:12px; margin-top:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <label style="font-size:11px; font-weight:700; color:#121214; display:flex; align-items:center; gap:5px;">
            <span>🔒 PRIVATE ADMIN NOTES & DESCRIPTION</span>
            <span style="font-size:10px; color:#888894; font-weight:500;">(Private to admin • Analyzed by Gemini AI)</span>
          </label>
          <button type="button" class="primary-btn" style="padding:3px 9px; font-size:11px; background:var(--accent-orange); color:#fff; border:none;" onclick="saveApplicantDescription('${app.id}')">💾 Save Note</button>
        </div>
        <textarea id="admin-desc-${app.id}" placeholder="Describe this editor (e.g. exceptional at fast pacing, 3D motion design, reliable turnaround under 24hrs, needs sound guidance)..." style="width:100%; box-sizing:border-box; padding:8px 10px; font-size:12px; border-radius:8px; border:1px solid var(--border-subtle); background:#ffffff; color:#121214; resize:vertical; min-height:46px; font-family:inherit;">${escapeHtml(app.adminDescription || '')}</textarea>
      </div>

      <!-- Gemini AI Profile Analysis Card (Interactive) -->
      ${app.aiAnalysis ? `
        <div class="ai-analysis-card" id="ai-card-${app.id}" style="background:#f5f2ec; border:1px solid var(--border-subtle); border-radius:12px; padding:12px 16px; margin-top:12px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:15px;">✨</span>
              <div>
                <span style="font-size:12.5px; font-weight:800; color:#121214;">${escapeHtml(app.aiAnalysis.archetype || 'Video Editor')}</span>
                <span style="font-size:11px; background:var(--accent-orange); color:#fff; font-weight:700; padding:1px 7px; border-radius:10px; margin-left:6px;">Score: ${app.aiAnalysis.rating || 85}/100</span>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:11px; color:#5a5a62;">AI Recommended Phase:</span>
              <span class="phase-tier-badge phase-${app.aiAnalysis.recommendedTier || 'normal'}">${escapeHtml(app.aiAnalysis.recommendedTierLabel || app.aiAnalysis.recommendedTier || 'Normal')}</span>
              ${(tier !== app.aiAnalysis.recommendedTier) ? `
                <button type="button" class="secondary-btn light-btn" onclick="applyAiRecommendedTier('${app.id}', '${app.aiAnalysis.recommendedTier}')" style="padding:2px 7px; font-size:10px; border-color:#8b5cf6; color:#7c3aed; font-weight:700;">Apply Tier ✓</button>
              ` : ''}
            </div>
          </div>
          <div style="font-size:11.5px; color:#121214; margin-top:6px; line-height:1.45;"><strong>Executive Summary:</strong> ${escapeHtml(app.aiAnalysis.executiveSummary || '')}</div>
          ${app.aiAnalysis.strengths && app.aiAnalysis.strengths.length ? `
            <div style="font-size:11px; color:#5a5a62; margin-top:4px; display:flex; flex-wrap:wrap; gap:8px;">
              ${app.aiAnalysis.strengths.map(s => `<span style="background:rgba(99,102,241,0.1); padding:2px 8px; border-radius:6px; color:#6366f1; border:1px solid rgba(99,102,241,0.2);">✓ ${escapeHtml(s)}</span>`).join('')}
            </div>
          ` : ''}
          <div style="font-size:11.5px; color:#121214; margin-top:4px;"><strong>Best Client Fit:</strong> ${escapeHtml(app.aiAnalysis.bestFit || '')}</div>
          <div style="font-size:11.5px; color:#5a5a62; margin-top:4px; font-style:italic;">💡 <strong>Coaching Advice for Admin:</strong> ${escapeHtml(app.aiAnalysis.coachingAdvice || '')}</div>
        </div>
      ` : ''}

      <!-- Admin Feedback for applicant status view (Visible to editor in status tracker) -->
      <div style="background:rgba(217,78,40,0.06); border:1px solid rgba(217,78,40,0.2); padding:10px 12px; border-radius:8px; margin-top:10px;">
        <label style="font-size:11px; font-weight:700; color:var(--accent-orange); display:block; margin-bottom:4px;">PUBLIC STATUS FEEDBACK (Visible to Editor):</label>
        <div style="display:flex; gap:8px;">
          <input type="text" id="admin-feedback-${app.id}" placeholder="e.g. Sent project brief via email. Submit rough cut by Friday" value="${escapeHtml(app.adminFeedback || '')}" style="flex:1; padding:6px 10px; font-size:12px; border-radius:6px; border:1px solid var(--border-subtle); background:#ffffff; color:#121214;">
          <button class="primary-btn" style="padding:6px 12px; font-size:11px; white-space:nowrap;" onclick="saveApplicantFeedback('${app.id}')">Save</button>
        </div>
      </div>

      <div class="applicant-actions-bar" style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div class="applicant-action-left" style="display:flex; flex-wrap:wrap; gap:6px;">
          <button class="primary-btn" id="btn-ai-analyze-${app.id}" onclick="triggerGeminiEditorAnalysis('${app.id}')" style="padding:6px 12px; font-size:11px; background:linear-gradient(135deg, #8b5cf6, #6366f1); color:#fff; border:none; box-shadow:0 2px 8px rgba(139,92,246,0.3);" title="Analyze editor profile and notes with Google Gemini AI">
            <span>✨ AI Analysis</span>
          </button>
          <button class="primary-btn" onclick="openDirectGmailModal('${app.id}')" style="padding:6px 12px; font-size:11px; background:linear-gradient(135deg, #ea4335, #c5221f); color:#fff; border:none; box-shadow:0 2px 8px rgba(234,67,53,0.3);" title="Email editor directly via your Gmail & AI Assistant">
            <span>📧 Email via Gmail</span>
          </button>
          <a href="${app.portfolio}" target="_blank" rel="noopener" class="portfolio-link-btn" title="Inspect Editor Work" style="color:#121214; border:1px solid var(--border-subtle); background:#ffffff;">
            <span>View Portfolio ↗</span>
          </a>
          <button class="primary-btn" onclick="openChatWithEditor('${app.id}')" style="padding:6px 12px; font-size:11px; background:linear-gradient(135deg, #3b82f6, #2563eb); color:#fff;" title="Chat directly in Portal">💬 Chat</button>
          <button class="secondary-btn light-btn" onclick="openPracticeAssignmentModal('${app.id}')" style="padding:6px 12px; font-size:11px; background:#ffffff; color:#121214; border:1px solid var(--border-subtle);" title="Assign practice brief">🎯 Practice Task</button>
          <button class="primary-btn" onclick="openClientProjectModal('${app.id}')" style="padding:6px 12px; font-size:11px; background:linear-gradient(135deg, var(--accent-orange), #ea580c); color:#fff;" title="Assign commercial client project">🎬 Client Project</button>
          <button class="secondary-btn light-btn" onclick="openFeaturedEditorModal('${app.id}')" style="padding:6px 12px; font-size:11px; color:#d94e28; border:1px solid rgba(217,78,40,0.3); background:#ffffff;" title="Feature in Special Spotlight">⭐ Feature</button>
        </div>

        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <!-- Role Selector: Editor vs Manager -->
          <select class="role-select" onchange="updateApplicantRole('${app.id}', this.value)" title="Assign Role (Manager can access & manage Admin Studio)" style="background:#ffffff; color:#121214; border:1px solid var(--border-subtle); border-radius:8px; padding:6px 10px; font-size:11.5px; font-weight:700; cursor:pointer;">
            <option value="editor" ${!isManager ? 'selected' : ''}>👤 Editor</option>
            <option value="manager" ${isManager ? 'selected' : ''}>👑 Manager (Admin Access)</option>
          </select>

          <!-- Phase / Tier Selector (Admin Exclusive) -->
          <select class="tier-select" onchange="updateApplicantTier('${app.id}', this.value)" title="Admin Phase Tier (Confidential)" style="background:#ffffff; color:#121214; border:1px solid var(--border-subtle); border-radius:8px; padding:6px 10px; font-size:11.5px; font-weight:700; cursor:pointer;">
            <option value="special" ${tier === 'special' ? 'selected' : ''}>⭐ Special Editor</option>
            <option value="normal" ${tier === 'normal' ? 'selected' : ''}>💼 Normal Editor</option>
            <option value="basic" ${tier === 'basic' ? 'selected' : ''}>🔰 Basic Editor</option>
          </select>

          <!-- Status Selector -->
          <select class="status-select" onchange="updateApplicantStatus('${app.id}', this.value)" style="background:#ffffff; color:#121214; border:1px solid var(--border-subtle); border-radius:8px; padding:6px 10px; font-size:11.5px; font-weight:700; cursor:pointer;">
            <option value="pending" ${app.status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
            <option value="trial" ${app.status === 'trial' ? 'selected' : ''}>🎯 Trial</option>
            <option value="selected" ${app.status === 'selected' ? 'selected' : ''}>✅ Selected</option>
            <option value="rejected" ${app.status === 'rejected' ? 'selected' : ''}>❌ Rejected</option>
          </select>
          <button class="delete-btn" onclick="moveApplicantToTrash('${app.id}')" title="Move to Recycle Bin">Delete</button>
        </div>
      </div>
    </div>
  `;
}

// Render Applicants Roster in Admin Studio
function renderApplicantsManager() {
  const listEl = document.getElementById("applicants-manage-list");
  if (!listEl) return;

  if (!applicants || applicants.length === 0) {
    listEl.innerHTML = `
      <div class="empty-cat-box">
        <h4>No editor applications received yet</h4>
        <p>When video editors apply or sign in on your website, they appear here.</p>
      </div>
    `;
    return;
  }

  // Helper to reliably check if an editor is genuinely awaiting approval
  const isPendingReview = (a) => {
    if (!a) return false;
    if (a.editorTier === 'special' || a.editorTier === 'basic') return false;
    if (a.isApproved === true && a.status !== 'pending') return false;
    return a.status === 'pending' || a.isApproved === false || !a.editorTier || a.editorTier === 'pending';
  };

  // Calculate Tier Counts & Pending Approvals
  const pendingList = applicants.filter(isPendingReview);
  const specialTotal = applicants.filter(a => !isPendingReview(a) && (a.editorTier === 'special' || (!a.editorTier && a.status === 'selected'))).length;
  const normalTotal = applicants.filter(a => !isPendingReview(a) && ((!a.editorTier && a.status !== 'selected') || a.editorTier === 'normal')).length;
  const basicTotal = applicants.filter(a => !isPendingReview(a) && a.editorTier === 'basic').length;

  safeSetText("count-tier-all", applicants.length);
  safeSetText("count-tier-pending", pendingList.length);
  safeSetText("count-tier-special", specialTotal);
  safeSetText("count-tier-normal", normalTotal);
  safeSetText("count-tier-basic", basicTotal);
  safeSetText("dash-applicants-total", applicants.length);
  safeSetText("cta-app-count", applicants.length);
  safeSetText("cloud-sync-count", applicants.length);
  if (window.updateAiCopilotBadge) window.updateAiCopilotBadge();

  // Filter list by Search
  let filtered = [...applicants];
  if (currentRosterSearchQuery) {
    const q = currentRosterSearchQuery;
    filtered = filtered.filter(a => {
      return (a.name || "").toLowerCase().includes(q) ||
        (a.email || "").toLowerCase().includes(q) ||
        (a.phone || "").includes(q) ||
        (a.tools || "").toLowerCase().includes(q) ||
        (a.specialization || "").toLowerCase().includes(q) ||
        (a.city || "").toLowerCase().includes(q) ||
        (a.adminDescription || "").toLowerCase().includes(q);
    });
  }

  // Filter by Tier Tab if active
  if (currentRosterTierFilter !== "all") {
    if (currentRosterTierFilter === "pending") {
      filtered = filtered.filter(isPendingReview);
    } else {
      filtered = filtered.filter(a => {
        if (isPendingReview(a)) return false;
        const tier = a.editorTier || (a.status === 'selected' ? 'special' : (a.status === 'trial' ? 'normal' : 'basic'));
        return tier === currentRosterTierFilter;
      });
    }
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-cat-box" style="padding:32px 20px; text-align:center; background:#ffffff; border-radius:16px; border:1px solid var(--border-subtle);">
        <h4>No editors found matching criteria</h4>
        <p style="color:#5a5a62; font-size:12px;">Try clearing your search query or switching phase tabs.</p>
      </div>
    `;
    return;
  }

  // DIVIDED PHASE SECTIONS VIEW MODE (Grouped into Pending, Special, Normal, Basic)
  if (currentRosterViewMode === "grouped" && currentRosterTierFilter === "all" && !currentRosterSearchQuery) {
    const specialList = filtered.filter(a => !isPendingReview(a) && (a.editorTier === 'special' || (!a.editorTier && a.status === 'selected')));
    const normalList = filtered.filter(a => !isPendingReview(a) && ((!a.editorTier && a.status !== 'selected') || a.editorTier === 'normal'));
    const basicList = filtered.filter(a => !isPendingReview(a) && a.editorTier === 'basic');
    const pendingListFiltered = filtered.filter(isPendingReview);

    let pendingHtml = '';
    if (pendingListFiltered.length > 0) {
      pendingHtml = '<div class="divided-phase-section" style="border-left: 4.5px solid #d97706; background:#fefdfb; border:1px solid rgba(245,158,11,0.3); border-radius:16px; padding:18px 20px; margin-bottom:22px; box-shadow:0 4px 16px rgba(18,18,20,0.03);">' +
        '<div class="divided-phase-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">' +
          '<div style="display:flex; align-items:center; gap:10px;">' +
            '<span style="font-size:22px;">🚨</span>' +
            '<div>' +
              '<div style="display:flex; align-items:center; gap:8px;">' +
                '<h4 style="font-size:16px; font-weight:800; color:#b45309; margin:0;">New Members Awaiting Approval (' + pendingListFiltered.length + ')</h4>' +
                '<span class="badge-mini" style="background:#f59e0b; color:#ffffff; font-weight:800; font-size:10px; padding:2px 8px; border-radius:8px;">ACTION REQUIRED</span>' +
              '</div>' +
              '<small style="color:#5a5a62; font-size:12px;">New editors who recently signed in or applied. Review their details and approve them into an active editing phase.</small>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="primary-btn" onclick="approveAllPendingMembers()" style="background:#10b981; border:none; padding:7px 14px; font-size:12px; font-weight:700; box-shadow:0 3px 10px rgba(16,185,129,0.25);">' +
            '✅ Approve All as Normal' +
          '</button>' +
        '</div>' +
        pendingListFiltered.map(renderSingleApplicantCard).join('') +
      '</div>';
    }

    listEl.innerHTML = pendingHtml + `
      <!-- PHASE 1: ⭐ SPECIAL EDITORS SECTION -->      <div class="divided-phase-section" style="border-left: 4.5px solid #f59e0b;">
        <div class="divided-phase-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">⭐</span>
            <div>
              <h4 style="font-size:16px; font-weight:800; color:#121214; margin:0;">Special Editors Phase (${specialList.length})</h4>
              <small style="color:#5a5a62; font-size:12px;">Elite talent • High-retention & 3D motion experts • Assigned to high-budget commercial client projects</small>
            </div>
          </div>
          <span class="phase-tier-badge phase-special">⭐ Special Tier</span>
        </div>
        ${specialList.length ? specialList.map(renderSingleApplicantCard).join('') : '<div style="color:#888894; font-size:12px; padding:16px; text-align:center; background:#faf7f2; border-radius:10px;">No editors in Special Phase yet. Use the tier dropdown on any editor card below to promote them!</div>'}
      </div>

      <!-- PHASE 2: 💼 NORMAL EDITORS SECTION -->
      <div class="divided-phase-section" style="border-left: 4.5px solid #3b82f6;">
        <div class="divided-phase-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">💼</span>
            <div>
              <h4 style="font-size:16px; font-weight:800; color:#121214; margin:0;">Normal Editors Phase (${normalList.length})</h4>
              <small style="color:#5a5a62; font-size:12px;">Core reliable editors • Consistent turnaround • Standard client reels & YouTube video cuts</small>
            </div>
          </div>
          <span class="phase-tier-badge phase-normal">💼 Normal Tier</span>
        </div>
        ${normalList.length ? normalList.map(renderSingleApplicantCard).join('') : '<div style="color:#888894; font-size:12px; padding:16px; text-align:center; background:#faf7f2; border-radius:10px;">No editors in Normal Phase.</div>'}
      </div>

      <!-- PHASE 3: 🔰 BASIC EDITORS SECTION -->
      <div class="divided-phase-section" style="border-left: 4.5px solid #8b5cf6;">
        <div class="divided-phase-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">🔰</span>
            <div>
              <h4 style="font-size:16px; font-weight:800; color:#121214; margin:0;">Basic Editors Phase (${basicList.length})</h4>
              <small style="color:#5a5a62; font-size:12px;">Junior & trial editors • Developing pacing skills • In practice assignments and onboarding</small>
            </div>
          </div>
          <span class="phase-tier-badge phase-basic">🔰 Basic Tier</span>
        </div>
        ${basicList.length ? basicList.map(renderSingleApplicantCard).join('') : '<div style="color:#888894; font-size:12px; padding:16px; text-align:center; background:#faf7f2; border-radius:10px;">No editors in Basic Phase.</div>'}
      </div>
    `;
    return;
  }

  // FLAT LIST VIEW
  listEl.innerHTML = filtered.map(renderSingleApplicantCard).join('');
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
const escapeHTML = escapeHtml;
if (typeof window !== "undefined") {
  window.escapeHtml = escapeHtml;
  window.escapeHTML = escapeHtml;
}

// Update Applicant Status
window.updateApplicantStatus = async function(id, newStatus) {
  const app = applicants.find(a => a.id === id);
  if (app) {
    app.status = newStatus;
    if (newStatus === "selected") {
      app.adminFeedback = "Congratulations! You have been officially selected and hired into the GanaCuts Visuals active agency roster.";
      app.isApproved = true;
    } else if (newStatus === "trial") {
      app.adminFeedback = "Trial video project in progress. Raw footage and timeline details shared.";
    }
    saveRosterMetadataItem(id, { status: newStatus, isApproved: app.isApproved });
    saveApplicants();
    updateAdminUI();
    if (window.syncApplicantToSupabase) {
      await window.syncApplicantToSupabase(app);
    }
    syncAgencyVaultToSupabase();
    showToast(`✓ ${app.name} updated to "${newStatus === 'selected' ? 'Selected & Hired' : newStatus}"!`);
  }
};

// ==========================================================================
// AGENCY GOOGLE SPREADSHEET ENGINE & SELECTION TRACKER
// Target Admin Account: designsbygani@gmail.com
// ==========================================================================

let currentSheetFilter = "all";
let currentSheetSearch = "";

window.filterSheetByStatus = function(status) {
  currentSheetFilter = status;
  document.querySelectorAll(".sheet-filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === status);
  });
  renderAgencySheet(currentSheetFilter, currentSheetSearch);
};

window.handleSheetSearch = function(query) {
  currentSheetSearch = (query || "").trim().toLowerCase();
  renderAgencySheet(currentSheetFilter, currentSheetSearch);
};

window.updateApplicantStatusFromSheet = async function(id, newStatus) {
  const app = applicants.find(a => a.id === id);
  if (app) {
    app.status = newStatus;
    if (newStatus === "selected") {
      app.adminFeedback = "Congratulations! You have been officially selected and hired into the GanaCuts Visuals active agency roster.";
      app.isApproved = true;
    } else if (newStatus === "trial") {
      app.adminFeedback = "Trial video project approved / in progress. Keep up the high standard!";
    }
    saveRosterMetadataItem(id, { status: newStatus, isApproved: app.isApproved });
    saveApplicants();
    updateAdminUI();
    if (window.syncApplicantToSupabase) {
      await window.syncApplicantToSupabase(app);
    }
    syncAgencyVaultToSupabase();
    showToast(`✓ ${app.name} updated to "${newStatus === 'selected' ? 'Selected & Hired' : newStatus}"!`);
  }
};

window.renderAgencySheet = function(filter = currentSheetFilter, searchQuery = currentSheetSearch) {
  const tbody = document.getElementById("agency-spreadsheet-body");
  if (!tbody) return;

  const totalApps = applicants.length;
  const selectedApps = applicants.filter(a => a.status === "selected").length;
  const trialApps = applicants.filter(a => a.status === "trial").length;
  const pendingApps = applicants.filter(a => a.status === "pending").length;

  safeSetText("sheet-count-all", totalApps);
  safeSetText("sheet-count-selected", selectedApps);
  safeSetText("sheet-count-trial", trialApps);
  safeSetText("sheet-count-pending", pendingApps);
  safeSetText("sheet-kpi-selected", selectedApps);
  safeSetText("sheet-kpi-total", totalApps);
  safeSetText("sheet-kpi-trial", trialApps);
  safeSetText("sheet-kpi-pending", pendingApps);
  safeSetText("stat-selected-count", `${selectedApps} Selected`);
  safeSetText("dash-sheet-badge", `${selectedApps} Selected`);
  safeSetText("cta-sheet-selected-count", selectedApps);

  // Filter list
  let filtered = [...applicants];
  if (filter !== "all") {
    filtered = filtered.filter(a => (a.status || "pending") === filter);
  }

  if (searchQuery) {
    filtered = filtered.filter(a => {
      const q = searchQuery.toLowerCase();
      return (a.name || "").toLowerCase().includes(q) ||
        (a.email || "").toLowerCase().includes(q) ||
        (a.phone || "").includes(q) ||
        (a.tools || "").toLowerCase().includes(q) ||
        (a.languages || "").toLowerCase().includes(q) ||
        (a.specialization || "").toLowerCase().includes(q) ||
        (a.city || "").toLowerCase().includes(q) ||
        (a.notes || "").toLowerCase().includes(q);
    });
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="11" style="text-align:center; padding:36px 20px; color:#888894; font-size:13px;">
          No agency editors found matching filter "<strong>${escapeHtml(filter)}</strong>"${searchQuery ? ` and search query "<strong>${escapeHtml(searchQuery)}</strong>"` : ""}.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map((app, idx) => {
    const status = app.status || "pending";
    const cleanPhone = (app.phone || "").replace(/\D/g, "");
    const waPhone = cleanPhone.startsWith("91") ? cleanPhone : "91" + cleanPhone;
    const email = app.email || `${(app.name || "editor").toLowerCase().replace(/[^a-z0-9]/g, ".")}@gmail.com`;
    const isSelected = status === "selected";
    const rowClass = isSelected ? "row-selected" : "";

    let waText = `Hi ${app.name}, this is GanaCuts Visuals.`;
    if (isSelected) {
      waText = `Hi ${app.name}, this is GanaCuts Visuals. Congratulations on being selected in our agency roster! Let's connect on upcoming client projects.`;
    }

    return `
      <tr class="${rowClass}">
        <td style="color:#71717a; font-weight:700;">${idx + 1}</td>
        <td>
          <select class="sheet-status-select ${status}" onchange="updateApplicantStatusFromSheet('${app.id}', this.value)">
            <option value="selected" ${status === "selected" ? "selected" : ""}>✓ Selected & Hired</option>
            <option value="trial" ${status === "trial" ? "selected" : ""}>⚡ Paid Trial</option>
            <option value="pending" ${status === "pending" ? "selected" : ""}>⏳ Pending Review</option>
            <option value="rejected" ${status === "rejected" ? "selected" : ""}>✕ Rejected</option>
          </select>
        </td>
        <td style="min-width:200px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${getEditorAvatarSrc(app)}" alt="${escapeHtml(app.name)}" onerror="this.onerror=null;this.src='https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(app.name)}'" class="sheet-avatar-circle" style="width:34px; height:34px; border-radius:50%; object-fit:cover; border:1.5px solid rgba(255,255,255,0.2); box-shadow:0 0 8px rgba(0,0,0,0.4); flex-shrink:0;">
            <div>
              <div style="font-weight:700; color:#fff; font-size:13px;">${escapeHtml(app.name)}</div>
              <div style="font-size:11px; color:#888;">${escapeHtml(app.city || "Remote")}</div>
            </div>
          </div>
        </td>
        <td>
          <a href="mailto:${encodeURIComponent(email)}" style="color:#60a5fa; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">
            <span>${escapeHtml(email)}</span>
          </a>
        </td>
        <td style="color:#121214; font-weight:600; white-space:nowrap;">
          <span>📞 ${escapeHtml(cleanPhone ? (cleanPhone.startsWith('91') ? '+' + cleanPhone : '+91 ' + cleanPhone) : (app.phone || 'Google Account'))}</span>
        </td>
        <td style="color:#d4d4d8;">
          <div>${escapeHtml(app.tools || "Premiere Pro / DaVinci")}</div>
          <div style="font-size:10.5px; color:#10b981; font-weight:700; margin-top:2px;">🗣️ ${escapeHtml(app.languages || 'English, Telugu')}</div>
        </td>
        <td style="font-weight:600; color:#e4e4e7;">${escapeHtml(app.specialization || "Video Editing")}</td>
        <td style="color:#fbbf24; font-weight:700;">${escapeHtml(app.rate || "₹800")}</td>
        <td>
          <a href="${app.portfolio}" target="_blank" rel="noopener" class="portfolio-link-btn" style="padding:4px 10px; font-size:11px;">
            <span>Drive / Links ↗</span>
          </a>
        </td>
        <td style="font-size:11px; color:#a1a1aa;">${escapeHtml(app.appliedAt || "Recent")}</td>
        <td>
          <div style="display:flex; gap:6px; align-items:center;">
            <button type="button" class="quick-reply-pill" onclick="openDirectGmailModal('${app.id}')" title="Email via Gmail & AI" style="padding:4px 8px; font-size:11px; background:rgba(234,67,53,0.12); color:#ea4335; border-color:rgba(234,67,53,0.3); font-weight:700;">
              Gmail ✉️
            </button>
            <button type="button" class="quick-reply-pill" onclick="openChatWithEditor('${app.id}')" title="Chat directly in Admin Studio" style="padding:4px 8px; font-size:11px;">
              Chat 💬
            </button>
            <button type="button" class="quick-reply-pill" onclick="assignProjectToEditor('${app.id}')" title="Assign project to this editor" style="padding:4px 8px; font-size:11px; background:rgba(59,130,246,0.15); color:#60a5fa; border-color:rgba(59,130,246,0.3);">
              Task +
            </button>
            <button type="button" class="quick-reply-pill" onclick="openFeaturedEditorModal('${app.id}')" title="Feature in Special Spotlight" style="padding:4px 8px; font-size:11px; background:rgba(217,78,40,0.12); color:#d94e28; border-color:rgba(217,78,40,0.3);">
              ⭐ Feature
            </button>
            <button type="button" class="delete-btn" onclick="moveApplicantToTrash('${app.id}')" title="Move to Recycle Bin" style="padding:4px 8px; font-size:11px;">
              🗑️
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
};

// Export to CSV for Google Sheets
window.exportAgencyRosterToCSV = function() {
  if (applicants.length === 0) {
    alert("No editors currently in agency roster to export.");
    return;
  }

  const headers = [
    "Row No.",
    "Status",
    "Editor Name",
    "Gmail / Email",
    "Contact Phone",
    "City / Location",
    "Editing Software",
    "Specialization Style",
    "Expected payment per reel/video",
    "Portfolio Link",
    "Applied Date",
    "Admin Feedback & Notes"
  ];

  const rows = applicants.map((app, index) => {
    const cleanPhone = (app.phone || "").replace(/\D/g, "");
    const email = app.email || `${(app.name || "editor").toLowerCase().replace(/[^a-z0-9]/g, ".")}@gmail.com`;
    return [
      index + 1,
      app.status || "pending",
      app.name || "",
      email,
      cleanPhone ? `+${cleanPhone}` : "",
      app.city || "",
      app.tools || "",
      app.specialization || "",
      app.rate || "",
      app.portfolio || "",
      app.appliedAt || "",
      app.adminFeedback || app.notes || ""
    ];
  });

  const csvContent = "\uFEFF" + [headers, ...rows]
    .map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const dateStr = new Date().toISOString().slice(0, 10);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ganacuts_agency_roster_designsbygani_${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  alert(`✓ Google Sheet CSV downloaded!\nFile: ganacuts_agency_roster_designsbygani_${dateStr}.csv\n\nYou can upload or open this directly in Google Drive under designsbygani@gmail.com.`);
};

// Copy TSV for 1-Click Paste into Google Sheets
window.copySheetDataForGoogleSheets = function() {
  if (applicants.length === 0) {
    alert("No editors to copy.");
    return;
  }

  const headers = [
    "No.",
    "Status",
    "Editor Name",
    "Gmail / Email",
    "Contact Phone",
    "City",
    "Editing Tools",
    "Specialization",
    "Rate",
    "Portfolio Link",
    "Applied Date"
  ];

  const rows = applicants.map((app, index) => {
    const cleanPhone = (app.phone || "").replace(/\D/g, "");
    const email = app.email || `${(app.name || "editor").toLowerCase().replace(/[^a-z0-9]/g, ".")}@gmail.com`;
    return [
      index + 1,
      app.status || "pending",
      app.name || "",
      email,
      cleanPhone ? `+${cleanPhone}` : "",
      app.city || "",
      app.tools || "",
      app.specialization || "",
      app.rate || "",
      app.portfolio || "",
      app.appliedAt || ""
    ];
  });

  const tsv = [headers, ...rows]
    .map(row => row.map(val => String(val).replace(/[\t\r\n]/g, " ")).join("\t"))
    .join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tsv).then(() => {
      alert("✓ Copied to Clipboard in Google Sheets format!\n\nOpen your Google Sheet under designsbygani@gmail.com and press Ctrl+V to paste all columns and rows.");
    }).catch(() => {
      prompt("Copy table data below and paste into Google Sheets:", tsv);
    });
  } else {
    prompt("Copy table data below and paste into Google Sheets:", tsv);
  }
};

// Email Summary Report to designsbygani@gmail.com
window.sendSheetEmailToGani = function() {
  const selectedList = applicants.filter(a => a.status === "selected");
  const trialList = applicants.filter(a => a.status === "trial");
  const pendingList = applicants.filter(a => a.status === "pending");

  const subject = encodeURIComponent(`GanaCuts Visuals — Agency Editor Roster Report (${selectedList.length} Selected Editors)`);

  let body = `GANACUTS VISUALS — AGENCY ROSTER REPORT\n`;
  body += `Creative Studio: GanaCuts Visuals (designsbygani@gmail.com)\n`;
  body += `Generated: ${new Date().toLocaleString()}\n`;
  body += `===================================================\n\n`;
  body += `SELECTED & HIRED IN AGENCY (${selectedList.length}):\n`;
  if (selectedList.length === 0) {
    body += `None marked as selected yet.\n`;
  } else {
    selectedList.forEach((e, i) => {
      body += `${i + 1}. ${e.name} — ${e.email || 'N/A'} — Phone: ${e.phone} — Rate: ${e.rate || '₹800'} — Style: ${e.specialization}\n   Portfolio: ${e.portfolio}\n`;
    });
  }

  body += `\nIN PAID TRIAL (${trialList.length}):\n`;
  trialList.forEach((e, i) => {
    body += `${i + 1}. ${e.name} — Phone: ${e.phone} — Style: ${e.specialization}\n`;
  });

  body += `\nAWAITING REVIEW (${pendingList.length}):\n`;
  pendingList.forEach((e, i) => {
    body += `${i + 1}. ${e.name} — Phone: ${e.phone} — Style: ${e.specialization}\n`;
  });

  body += `\n===================================================\n`;
  body += `Total Editors in Database: ${applicants.length}\n`;
  body += `Open Admin Studio: http://localhost:3000/admin\n`;

  window.location.href = `mailto:designsbygani@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
};

// Toggle Google Sync instructions dropdown
window.toggleGoogleSyncInstructions = function() {
  const box = document.getElementById("google-sync-instructions");
  const icon = document.getElementById("sync-toggle-icon");
  if (!box) return;
  const isHidden = box.classList.contains("hidden");
  if (isHidden) {
    box.classList.remove("hidden");
    if (icon) icon.textContent = "▲";
    const webhookInput = document.getElementById("google-sheet-webhook-url");
    if (webhookInput) {
      webhookInput.value = localStorage.getItem("cutscale_gsheet_webhook") || "";
    }
  } else {
    box.classList.add("hidden");
    if (icon) icon.textContent = "▼";
  }
};

// Save Webhook URL
window.saveGoogleSheetWebhook = function() {
  const input = document.getElementById("google-sheet-webhook-url");
  const statusEl = document.getElementById("webhook-save-status");
  if (!input) return;
  const url = input.value.trim();
  localStorage.setItem("cutscale_gsheet_webhook", url);
  if (statusEl) {
    statusEl.style.display = "block";
    statusEl.textContent = url ? "✓ Webhook URL saved! New applicants will automatically sync to your Google Sheet." : "✓ Webhook cleared.";
    setTimeout(() => { statusEl.style.display = "none"; }, 4000);
  }
};

// Auto-sync single applicant to Google Sheet Webhook if configured
function syncApplicantToGoogleSheet(applicant) {
  const webhookUrl = localStorage.getItem("cutscale_gsheet_webhook");
  if (!webhookUrl) return;
  try {
    fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applicant)
    }).catch(err => console.log("Google Sheet sync notice:", err));
  } catch (e) {}
}

// =========================================================================
// PRACTICE ASSIGNMENTS & CLIENT PROJECTS ENGINE (TABLE ARCHITECTURE)
// =========================================================================
function loadPracticeAssignments() {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRACTICE_ASGS);
    practiceAssignments = raw ? JSON.parse(raw) : [];
  } catch (e) {
    practiceAssignments = [];
  }
  if (Array.isArray(practiceAssignments)) {
    practiceAssignments = practiceAssignments.filter(a => a && a.id && a.id !== "asg_practice_default" && !deletedIds.has(a.id));
  } else {
    practiceAssignments = [];
  }
  localStorage.setItem(STORAGE_KEY_PRACTICE_ASGS, JSON.stringify(practiceAssignments));
  window.practiceAssignments = practiceAssignments;
  return practiceAssignments;
}

async function saveAgencyFoldersAndSync(folders) {
  if (!profile) profile = { ...DEFAULT_PROFILE };
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  profile.agencyFolders = (folders || []).filter(f => f && f.id && f.id !== "folder_drive_vault" && !deletedIds.has(f.id));
  localStorage.setItem(STORAGE_KEY_AGENCY_FOLDERS, JSON.stringify(profile.agencyFolders));
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  if (typeof window !== "undefined") window.profile = profile;
  await persistPortfolioToServer();
  await syncAgencyVaultToSupabase();
  return true;
}

async function savePracticeAssignmentsAndSync(tasks) {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  practiceAssignments = (tasks || []).filter(a => a && a.id && a.id !== "asg_practice_default" && !deletedIds.has(a.id));
  window.practiceAssignments = practiceAssignments;
  localStorage.setItem(STORAGE_KEY_PRACTICE_ASGS, JSON.stringify(practiceAssignments));
  await persistPortfolioToServer();
  await syncAgencyVaultToSupabase();
  return true;
}

async function saveClientProjectsAndSync(projs) {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  clientProjects = (projs || []).filter(p => p && p.id && p.id !== "proj_client_default" && !deletedIds.has(p.id));
  window.clientProjects = clientProjects;
  localStorage.setItem(STORAGE_KEY_CLIENT_PROJS, JSON.stringify(clientProjects));
  await persistPortfolioToServer();
  await syncAgencyVaultToSupabase();
  return true;
}

async function saveToolsAndSync(tools) {
  if (!profile) profile = { ...DEFAULT_PROFILE };
  profile.tools = Array.isArray(tools) ? tools : [...DEFAULT_TOOLS];
  localStorage.setItem(STORAGE_KEY_TOOLS, JSON.stringify(profile.tools));
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  if (typeof window !== "undefined") {
    window.profile = profile;
    window.tools = profile.tools;
  }
  await persistPortfolioToServer();
  await syncAgencyVaultToSupabase();
  if (typeof renderTools === 'function') renderTools();
  if (typeof renderAdminToolsList === 'function') renderAdminToolsList();
  return true;
}

async function saveFeaturedEditorsAndSync(editors) {
  if (!profile) profile = { ...DEFAULT_PROFILE };
  profile.featuredEditors = Array.isArray(editors) ? editors : [];
  localStorage.setItem(STORAGE_KEY_PROF, JSON.stringify(profile));
  if (typeof window !== "undefined") window.profile = profile;
  await persistPortfolioToServer();
  await syncAgencyVaultToSupabase();
  if (typeof renderFeaturedEditors === 'function') renderFeaturedEditors();
  return true;
}

function savePracticeAssignments() {
  return savePracticeAssignmentsAndSync(practiceAssignments);
}

function loadClientProjects() {
  const deletedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_VAULT_IDS) || "[]"));
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CLIENT_PROJS);
    clientProjects = raw ? JSON.parse(raw) : [];
  } catch (e) {
    clientProjects = [];
  }
  if (Array.isArray(clientProjects)) {
    clientProjects = clientProjects.filter(p => p && p.id && p.id !== "proj_client_default" && !deletedIds.has(p.id));
  } else {
    clientProjects = [];
  }
  localStorage.setItem(STORAGE_KEY_CLIENT_PROJS, JSON.stringify(clientProjects));
  window.clientProjects = clientProjects;
  return clientProjects;
}

function saveClientProjects() {
  return saveClientProjectsAndSync(clientProjects);
}

// Initial loader
loadPracticeAssignments();
loadClientProjects();

window.loadPracticeAssignments = loadPracticeAssignments;
window.savePracticeAssignments = savePracticeAssignments;
window.loadClientProjects = loadClientProjects;
window.saveClientProjects = saveClientProjects;
window.saveAgencyFoldersAndSync = saveAgencyFoldersAndSync;
window.savePracticeAssignmentsAndSync = savePracticeAssignmentsAndSync;
window.saveClientProjectsAndSync = saveClientProjectsAndSync;
window.saveToolsAndSync = saveToolsAndSync;
window.saveFeaturedEditorsAndSync = saveFeaturedEditorsAndSync;
window.recordDeletedVaultId = recordDeletedVaultId;

window.getPracticeAssignmentsForEditor = function(editorId) {
  loadPracticeAssignments();
  return (practiceAssignments || []).filter(a => {
    if (!a.assignedEditorIds || !Array.isArray(a.assignedEditorIds) || a.assignedEditorIds.length === 0) return true;
    return a.assignedEditorIds.includes('all') || a.assignedEditorIds.includes(editorId);
  });
};

window.getClientProjectsForEditor = function(editorId) {
  loadClientProjects();
  return (clientProjects || []).filter(p => {
    if (!p.assignedEditorIds || !Array.isArray(p.assignedEditorIds) || p.assignedEditorIds.length === 0) return true;
    return p.assignedEditorIds.includes('all') || p.assignedEditorIds.includes(editorId);
  });
};

window.createPracticeAssignment = async function({ title, description, links, assignedEditorIds }) {
  loadPracticeAssignments();
  const newAsg = {
    id: "asg_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
    title: title || "Practice Editing Task",
    description: description || "Follow high-retention pacing and audio sound design.",
    links: Array.isArray(links) ? links : [],
    assignedEditorIds: Array.isArray(assignedEditorIds) && assignedEditorIds.length > 0 ? assignedEditorIds : ["all"],
    submissions: {},
    createdAt: Date.now()
  };
  practiceAssignments.unshift(newAsg);
  await savePracticeAssignmentsAndSync(practiceAssignments);

  const targetIds = newAsg.assignedEditorIds.includes('all')
    ? applicants.map(a => a.id)
    : newAsg.assignedEditorIds;

  targetIds.forEach(edId => {
    if (typeof sendAdminMessage === 'function') {
      sendAdminMessage(edId, `🎯 New Practice Assignment from GanaCuts Visuals: "${newAsg.title}". Check your Practice Assignments table to download raw assets and submit your work.`, "GanaCuts Visuals (Admin)");
    }
  });

  return newAsg;
};

window.createClientProject = async function({ clientName, title, description, links, assignedEditorIds, deadline }) {
  loadClientProjects();
  const newProj = {
    id: "proj_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
    clientName: clientName || "Commercial Client",
    title: title || "Client Reel Cut",
    description: description || "High-retention commercial cut.",
    links: Array.isArray(links) ? links : [],
    assignedEditorIds: Array.isArray(assignedEditorIds) && assignedEditorIds.length > 0 ? assignedEditorIds : ["all"],
    deadline: deadline || "24-48 Hours",
    submissions: {},
    createdAt: Date.now()
  };
  clientProjects.unshift(newProj);
  await saveClientProjectsAndSync(clientProjects);

  const targetIds = newProj.assignedEditorIds.includes('all')
    ? applicants.map(a => a.id)
    : newProj.assignedEditorIds;

  targetIds.forEach(edId => {
    if (typeof sendAdminMessage === 'function') {
      sendAdminMessage(edId, `🎬 New Client Project Assigned: "${newProj.title}" for "${newProj.clientName}". Check your Client Projects table to download assets and submit your cut.`, "GanaCuts Visuals (Admin)");
    }
  });

  return newProj;
};

window.deletePracticeAssignment = async function(asgId) {
  if (typeof recordDeletedVaultId === 'function') recordDeletedVaultId(asgId);
  loadPracticeAssignments();
  practiceAssignments = practiceAssignments.filter(a => a && a.id !== asgId);
  return await savePracticeAssignmentsAndSync(practiceAssignments);
};

window.deleteClientProject = async function(projId) {
  if (typeof recordDeletedVaultId === 'function') recordDeletedVaultId(projId);
  loadClientProjects();
  clientProjects = clientProjects.filter(p => p && p.id !== projId);
  return await saveClientProjectsAndSync(clientProjects);
};

window.submitPracticeAssignmentWork = async function(asgId, editorId, videoUrl, notes) {
  loadPracticeAssignments();
  const asg = practiceAssignments.find(a => a.id === asgId);
  if (!asg) return;
  if (!asg.submissions) asg.submissions = {};
  const now = new Date();
  const submittedAt = now.toLocaleDateString("en-IN", { day: '2-digit', month: 'short' }) + ", " + now.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' });
  asg.submissions[editorId] = { videoUrl, notes, submittedAt };
  await savePracticeAssignmentsAndSync(practiceAssignments);

  const ed = applicants.find(a => a.id === editorId);
  if (ed) {
    if (!ed.practiceSubmissions) ed.practiceSubmissions = {};
    ed.practiceSubmissions[asgId] = { videoUrl, notes, submittedAt };
    saveApplicants();
    if (window.syncApplicantToSupabase) window.syncApplicantToSupabase(ed);
  }

  const edName = ed ? ed.name : "Editor";
  if (typeof sendEditorMessage === 'function') {
    sendEditorMessage(editorId, `📤 Submitted practice work for "${asg.title}": ${videoUrl} (${notes || 'Practice cut complete'})`, edName);
  }
};

window.submitClientProjectWork = async function(projId, editorId, videoUrl, notes) {
  loadClientProjects();
  const proj = clientProjects.find(p => p.id === projId);
  if (!proj) return;
  if (!proj.submissions) proj.submissions = {};
  const now = new Date();
  const submittedAt = now.toLocaleDateString("en-IN", { day: '2-digit', month: 'short' }) + ", " + now.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' });
  proj.submissions[editorId] = { videoUrl, notes, submittedAt, status: "submitted" };
  await saveClientProjectsAndSync(clientProjects);

  const ed = applicants.find(a => a.id === editorId);
  if (ed) {
    if (!ed.clientSubmissions) ed.clientSubmissions = {};
    ed.clientSubmissions[projId] = { videoUrl, notes, submittedAt };
    ed.submittedDraft = { url: videoUrl, notes, date: submittedAt };
    saveApplicants();
    if (window.syncApplicantToSupabase) window.syncApplicantToSupabase(ed);
  }

  const edName = ed ? ed.name : "Editor";
  if (typeof sendEditorMessage === 'function') {
    sendEditorMessage(editorId, `🎬 Submitted client cut for "${proj.title}" (${proj.clientName}): ${videoUrl} (${notes || 'Client cut ready for review'})`, edName);
  }
};

// Assign Project / Paid Trial to Editor
window.assignProjectToEditor = function(id) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;

  const isHired = app.status === "selected";
  if (isHired) {
    const clientName = prompt(`Enter Client / Brand name for ${app.name} (e.g. Kokapet Luxury Realtor / Tech Channel):`, "Commercial Brand Client");
    if (!clientName) return;
    const title = prompt(`Assign Client Project Title to ${app.name}:`, "30s Commercial Reel");
    if (!title) return;
    const footageUrl = prompt("Enter Google Drive / Dropbox raw client footage link:", "https://drive.google.com/drive/folders/client-footage");
    if (!footageUrl) return;
    const payout = prompt(`Enter instant UPI payout amount for this edit:`, app.rate || "₹1,200");
    const instructions = prompt("Enter Creative Brief & editing instructions:", "High-retention pacing, 128 BPM soundtrack, narrative storytelling subtitles, DaVinci grade.");

    app.assignedProject = {
      isClientProject: true,
      clientName,
      title,
      footageUrl,
      payout: payout || "₹1,200",
      instructions: instructions || "High-retention client cut.",
      deadline: "24-48 Hours"
    };
    app.adminFeedback = `Commercial Project assigned: "${title}" for ${clientName}. Download raw footage and submit draft cut.`;
  } else {
    const title = prompt(`Assign Practice / Test Task Title to ${app.name}:`, "Practice Task: Documentary / AI Storytelling & Pacing");
    if (!title) return;
    const footageUrl = prompt("Enter Google Drive / Dropbox raw footage link for test clip:", "https://drive.google.com/drive/folders/sample-footage");
    if (!footageUrl) return;
    const payout = prompt(`Enter test clip payout (or leave blank if trial):`, app.rate || "₹800");
    const instructions = prompt("Enter screening test instructions:", "Cut to beat, add zoom cuts, and demonstrate text animations.");

    app.assignedProject = {
      isClientProject: false,
      title,
      footageUrl,
      payout: payout || "₹800",
      instructions: instructions || "High-retention screening test.",
      deadline: "24-48 Hours"
    };
    app.status = "trial";
    app.adminFeedback = `Screening test assigned: "${title}". Raw assets link added to your workspace.`;
  }

  saveApplicants();
  updateAdminUI();
  if (window.syncApplicantToSupabase) {
    window.syncApplicantToSupabase(app);
  }
  alert(`✓ Assignment successfully saved for ${app.name}! They will see the raw footage and brief inside their Editor Studio.`);
};

// Approve submitted draft
window.approveEditorDraft = function(id) {
  const app = applicants.find(a => a.id === id);
  if (app) {
    app.status = "selected";
    app.adminFeedback = "Congratulations! Your video cut has been approved with distinction. You are now an active editor on the GanaCuts Visuals roster!";
    saveApplicants();
    updateAdminUI();
    alert(`✓ ${app.name}'s draft approved! Status upgraded to Selected / Hired.`);
  }
};

// Save Admin Feedback for Applicant
window.saveApplicantFeedback = function(id) {
  const input = document.getElementById(`admin-feedback-${id}`);
  if (!input) return;
  const app = applicants.find(a => a.id === id);
  if (app) {
    app.adminFeedback = input.value.trim();
    saveApplicants();
    alert(`✓ Note saved for ${app.name}! They will see this message when checking their status.`);
  }
};

// Save Trash Applicants
function saveTrashApplicants() {
  localStorage.setItem(STORAGE_KEY_TRASH_APPS, JSON.stringify(trashApplicants));
}

// Global Clean Toast Notification
function showToast(msg, duration = 3200) {
  let toast = document.getElementById("gcv-global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "gcv-global-toast";
    toast.style.cssText = "position:fixed; bottom:24px; right:24px; background:#18181c; border:1px solid #10b981; color:#fff; padding:12px 20px; border-radius:10px; font-size:13px; font-weight:600; box-shadow:0 10px 30px rgba(0,0,0,0.6); z-index:99999; display:flex; align-items:center; gap:8px; transition:opacity 0.3s, transform 0.3s; opacity:0; transform:translateY(10px); pointer-events:none;";
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
  }, duration);
}

// Move Applicant to Recycle Bin (Trash) - Permanently persistent
window.moveApplicantToTrash = async function(id) {
  const app = applicants.find(a => a.id === id);
  if (!app) return;
  if (!confirm(`Move "${app.name}" to Recycle Bin? You can restore their complete details anytime from the Recycle Bin tab.`)) return;

  const trashItem = {
    ...app,
    deletedAt: new Date().toLocaleString(),
    previousStatus: app.status || "pending"
  };
  trashApplicants.unshift(trashItem);
  saveTrashApplicants();

  // Add to deleted tombstone so remote fetch will NEVER resurrect it
  try {
    const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
    deletedAppIds.add(id);
    localStorage.setItem(STORAGE_KEY_DELETED_APP_IDS, JSON.stringify(Array.from(deletedAppIds)));
  } catch (e) {}

  applicants = applicants.filter(a => a.id !== id);
  saveApplicants();

  if (globalSupabase) {
    try {
      await globalSupabase.from('applicants').delete().eq('id', id);
    } catch (e) {
      console.warn("Supabase trash delete notice:", e);
    }
  }

  // Persist Recycle Bin state permanently in Supabase System Vault
  syncAgencyVaultToSupabase();
  updateAdminUI();
  showToast(`🗑️ "${app.name}" moved to Recycle Bin.`);
};

window.deleteApplicant = window.moveApplicantToTrash;

// Restore Applicant from Recycle Bin back to active roster
window.restoreApplicantFromTrash = async function(id) {
  const itemIndex = trashApplicants.findIndex(t => t.id === id);
  if (itemIndex === -1) return;

  const item = trashApplicants[itemIndex];
  trashApplicants.splice(itemIndex, 1);
  saveTrashApplicants();

  // Remove from deleted tombstone
  try {
    const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
    deletedAppIds.delete(id);
    localStorage.setItem(STORAGE_KEY_DELETED_APP_IDS, JSON.stringify(Array.from(deletedAppIds)));
  } catch (e) {}

  const restoredApp = {
    ...item,
    status: item.previousStatus || "pending"
  };
  delete restoredApp.deletedAt;
  delete restoredApp.previousStatus;

  applicants.unshift(restoredApp);
  saveApplicants();

  if (window.syncApplicantToSupabase) {
    await window.syncApplicantToSupabase(restoredApp);
  }

  // Update System Vault
  syncAgencyVaultToSupabase();
  updateAdminUI();
  showToast(`♻️ "${restoredApp.name}" restored to active roster!`);
};

// Permanently delete applicant from Recycle Bin
window.permanentlyDeleteApplicant = function(id) {
  const item = trashApplicants.find(t => t.id === id);
  const name = item ? item.name : "this editor";
  if (!confirm(`Permanently delete ${name} from Recycle Bin? This action cannot be undone.`)) return;

  trashApplicants = trashApplicants.filter(t => t.id !== id);
  saveTrashApplicants();

  try {
    const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
    deletedAppIds.add(id);
    localStorage.setItem(STORAGE_KEY_DELETED_APP_IDS, JSON.stringify(Array.from(deletedAppIds)));
  } catch (e) {}

  syncAgencyVaultToSupabase();
  updateAdminUI();
  showToast(`Editor permanently deleted.`);
};

// Empty entire Recycle Bin
window.emptyTrashBin = function() {
  if (trashApplicants.length === 0) {
    alert("Recycle Bin is already empty.");
    return;
  }
  if (!confirm(`Permanently empty entire Recycle Bin (${trashApplicants.length} editors)? This cannot be undone.`)) return;

  try {
    const deletedAppIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_APP_IDS) || "[]"));
    (trashApplicants || []).forEach(t => { if (t && t.id) deletedAppIds.add(t.id); });
    localStorage.setItem(STORAGE_KEY_DELETED_APP_IDS, JSON.stringify(Array.from(deletedAppIds)));
  } catch (e) {}

  trashApplicants = [];
  saveTrashApplicants();
  syncAgencyVaultToSupabase();
  updateAdminUI();
  showToast(`Recycle Bin emptied.`);
};

// Render Recycle Bin Manager View
window.renderTrashManager = function() {
  const listEl = document.getElementById("trash-manage-list");
  safeSetText("dash-trash-badge", trashApplicants.length);
  safeSetText("trash-total-count", trashApplicants.length);
  if (!listEl) return;

  if (trashApplicants.length === 0) {
    listEl.innerHTML = `
      <div class="empty-cat-box" style="padding:40px 20px; text-align:center; background:#ffffff; border:1px solid var(--border-subtle); border-radius:16px;">
        <div style="font-size:32px; margin-bottom:8px;">🗑️</div>
        <h4 style="color:#121214; font-size:16px; margin-bottom:6px; font-weight:800;">Recycle Bin is Empty</h4>
        <p style="color:#5a5a62; font-size:13px; max-width:440px; margin:0 auto;">When you delete members from the spreadsheet or editor roster, their complete details are safely held here for quick recovery.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px;">
      ${trashApplicants.map(app => `
        <div class="applicant-card" style="border:1px solid var(--border-subtle); border-left:4px solid #ef4444; background:#ffffff; box-shadow:0 4px 16px rgba(18,18,20,0.03); color:#121214;">
          <div class="applicant-top-bar">
            <div class="applicant-name-group">
              <span class="applicant-name" style="color:#121214; font-weight:800;">${escapeHtml(app.name)}</span>
              <span class="status-badge" style="background:rgba(239,68,68,0.12); color:#ef4444; border:1px solid rgba(239,68,68,0.3); font-weight:700;">Deleted: ${escapeHtml(app.deletedAt || 'Recent')}</span>
              <span style="font-size:11.5px; color:#5a5a62;">Prev Status: <strong style="color:#121214;">${escapeHtml(app.previousStatus || 'pending')}</strong></span>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="primary-btn" onclick="restoreApplicantFromTrash('${app.id}')" style="padding:6px 14px; font-size:12px; background:#10b981; border:none; font-weight:700;">
                ♻️ Restore to Active Roster
              </button>
              <button type="button" class="delete-btn" onclick="permanentlyDeleteApplicant('${app.id}')" style="padding:6px 12px; font-size:12px;">
                ✕ Erase
              </button>
            </div>
          </div>
          <div class="applicant-details-grid" style="margin-top:10px;">
            <div class="applicant-detail-item">
              <strong style="color:#121214;">Contact</strong>
              <span style="color:#5a5a62;">📞 ${escapeHtml(app.phone || 'N/A')} • ✉️ ${escapeHtml(app.email || 'N/A')} • 📍 ${escapeHtml(app.city || 'Remote')}</span>
            </div>
            <div class="applicant-detail-item">
              <strong style="color:#121214;">Tools & Styles</strong>
              <span style="color:#5a5a62;">🎬 ${escapeHtml(app.specialization || 'Video Editing')} (${escapeHtml(app.tools || 'Tools')})</span>
            </div>
            <div class="applicant-detail-item">
              <strong style="color:#121214;">Rate & Portfolio</strong>
              <span style="color:#5a5a62;">💰 ${escapeHtml(app.rate || 'Standard')} • <a href="${escapeHtml(app.portfolio || '#')}" target="_blank" rel="noopener" style="color:#2563eb; font-weight:700;">Link ↗</a></span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
};

// Category Manager (List, Reorder, Edit, Delete)
function renderCategoriesManager() {
  const listEl = document.getElementById("categories-manage-list");
  if (!listEl) return;

  if (categories.length === 0) {
    listEl.innerHTML = `<p style="padding:16px;text-align:center;color:var(--text-muted);">No categories created. Add one above.</p>`;
    return;
  }

  listEl.innerHTML = categories.map((cat, idx) => {
    const vCount = videos.filter(v => v.categoryId === cat.id).length;
    const isFirst = idx === 0;
    const isLast = idx === categories.length - 1;

    return `
      <div class="cat-item-card" data-cat-id="${cat.id}">
        <div class="cat-left-info">
          <div class="cat-order-badge">${idx + 1}</div>
          <div class="cat-titles">
            <h5>${cat.name}</h5>
            <small>${cat.subtitle || "No subtitle"} • <span class="badge-pill">${cat.aspect}</span> • ${vCount} Reels</small>
          </div>
        </div>

        <div class="cat-right-actions">
          <button class="reorder-btn" onclick="moveCategory('${cat.id}', 'up')" ${isFirst ? 'disabled style="opacity:0.3;"' : ''} title="Move Up">↑</button>
          <button class="reorder-btn" onclick="moveCategory('${cat.id}', 'down')" ${isLast ? 'disabled style="opacity:0.3;"' : ''} title="Move Down">↓</button>
          <button class="edit-btn" onclick="editCategory('${cat.id}')">Edit</button>
          <button class="delete-btn" onclick="deleteCategory('${cat.id}')">Delete</button>
        </div>
      </div>
    `;
  }).join("");
}

// Category Submit
const dashCatForm = document.getElementById("dash-category-form");
if (dashCatForm) {
  dashCatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("edit-cat-id").value;
    const name = document.getElementById("cat-name").value.trim();
    const subtitle = document.getElementById("cat-subtitle").value.trim();
    const aspect = document.getElementById("cat-aspect").value;

    if (editId) {
      const cat = categories.find(c => c.id === editId);
      if (cat) {
        cat.name = name;
        cat.subtitle = subtitle;
        cat.aspect = aspect;
        saveCategories();
        alert(`✓ Category "${name}" updated successfully!`);
      }
      cancelEditCategory();
    } else {
      categories.push({
        id: "cat_" + Date.now(),
        name,
        subtitle,
        aspect,
        order: categories.length + 1
      });
      saveCategories();
      dashCatForm.reset();
      alert(`✓ Category "${name}" created and added to live website!`);
    }
    renderPortfolio();
  });
}

window.editCategory = function(id) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;

  document.getElementById("edit-cat-id").value = cat.id;
  document.getElementById("cat-name").value = cat.name;
  document.getElementById("cat-subtitle").value = cat.subtitle;
  document.getElementById("cat-aspect").value = cat.aspect;

  document.getElementById("cat-form-title").textContent = `Edit Category: ${cat.name}`;
  document.getElementById("cat-submit-btn").textContent = "Save Changes";
  document.getElementById("cat-cancel-btn").classList.remove("hidden");
  document.getElementById("dash-category-form").scrollIntoView({ behavior: 'smooth' });
};

window.cancelEditCategory = function() {
  document.getElementById("edit-cat-id").value = "";
  document.getElementById("dash-category-form").reset();
  document.getElementById("cat-form-title").textContent = "+ Add New Portfolio Category";
  document.getElementById("cat-submit-btn").textContent = "Create Category";
  document.getElementById("cat-cancel-btn").classList.add("hidden");
};

window.deleteCategory = function(id) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;
  const vCount = videos.filter(v => v.categoryId === id).length;
  if (confirm(`Delete category "${cat.name}" and remove its section from the website? (${vCount} video(s) will also be removed)`)) {
    categories = categories.filter(c => c.id !== id);
    const removedVideos = videos.filter(v => v.categoryId === id);
    videos = videos.filter(v => v.categoryId !== id);
    categories.forEach((c, i) => c.order = i + 1);
    saveCategories();
    saveVideos();
    if (globalSupabase) {
      globalSupabase.from('categories').delete().eq('id', id).then(() => {
        console.log("Category removed from Supabase cloud:", id);
      }).catch(err => console.warn("Supabase category delete notice:", err));
      if (removedVideos.length > 0) {
        const removedIds = removedVideos.map(v => v.id);
        globalSupabase.from('portfolio_videos').delete().in('id', removedIds).catch(() => {});
      }
    }
    renderPortfolio();
  }
};

window.moveCategory = function(id, direction) {
  const idx = categories.findIndex(c => c.id === id);
  if (idx === -1) return;

  if (direction === "up" && idx > 0) {
    const temp = categories[idx];
    categories[idx] = categories[idx - 1];
    categories[idx - 1] = temp;
  } else if (direction === "down" && idx < categories.length - 1) {
    const temp = categories[idx];
    categories[idx] = categories[idx + 1];
    categories[idx + 1] = temp;
  }

  categories.forEach((c, i) => c.order = i + 1);
  saveCategories();
  renderPortfolio();
};

// Video Manager
function renderVideosManager() {
  const listEl = document.getElementById("dash-manage-list");
  if (!listEl) return;

  if (videos.length === 0) {
    listEl.innerHTML = `<p style="padding:16px;text-align:center;color:var(--text-muted);">No videos currently published.</p>`;
    return;
  }

  listEl.innerHTML = videos.map(v => `
    <div class="manage-item">
      <div class="manage-item-info">
        <img src="${getThumbnail(v)}" class="manage-thumb" alt="">
        <div>
          <div class="manage-item-title">${v.title}</div>
          <div class="manage-item-meta">${getCategoryName(v.categoryId)}</div>
        </div>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="edit-btn" onclick="editVideo('${v.id}')">Edit</button>
        <button class="delete-btn" onclick="deleteVideo('${v.id}')">Delete</button>
      </div>
    </div>
  `).join("");
}

window.editVideo = function(id) {
  const v = videos.find(item => item.id === id);
  if (!v) return;
  const editEl = document.getElementById("dash-edit-video-id");
  if (editEl) editEl.value = v.id;
  document.getElementById("dash-video-title").value = v.title || "";
  document.getElementById("dash-video-category").value = v.categoryId || "";
  document.getElementById("dash-video-duration").value = v.duration || "";
  document.getElementById("dash-video-thumbnail").value = v.thumbnail || "";
  document.getElementById("dash-video-url").value = v.videoUrl || "";
  const titleEl = document.getElementById("video-form-title");
  if (titleEl) titleEl.textContent = `Edit Video: ${v.title}`;
  const submitEl = document.getElementById("video-submit-btn");
  if (submitEl) submitEl.textContent = "Save Video Changes";
  const cancelEl = document.getElementById("video-cancel-btn");
  if (cancelEl) cancelEl.classList.remove("hidden");
  document.getElementById("dash-add-video-form")?.scrollIntoView({ behavior: "smooth" });
};

window.cancelEditVideo = function() {
  const editEl = document.getElementById("dash-edit-video-id");
  if (editEl) editEl.value = "";
  document.getElementById("dash-add-video-form")?.reset();
  const titleEl = document.getElementById("video-form-title");
  if (titleEl) titleEl.textContent = "+ Add Video to Live Portfolio";
  const submitEl = document.getElementById("video-submit-btn");
  if (submitEl) submitEl.textContent = "Publish to Live Portfolio";
  const cancelEl = document.getElementById("video-cancel-btn");
  if (cancelEl) cancelEl.classList.add("hidden");
};

window.deleteVideo = function(id) {
  if (confirm("Remove this video from your live portfolio?")) {
    videos = videos.filter(v => v.id !== id);
    saveVideos();
    if (globalSupabase) {
      globalSupabase.from('portfolio_videos').delete().eq('id', id).then(() => {
        console.log("Video removed from Supabase cloud:", id);
      }).catch(err => console.warn("Supabase video delete notice:", err));
    }
    renderPortfolio();
  }
};

// Tab Switching
window.switchAdminTab = function(tabName) {
  document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".admin-tab-pane").forEach(p => p.classList.remove("active"));

  const tabBtn = document.querySelector(`.admin-tab[data-tab="${tabName}"]`);
  const targetPane = document.getElementById(`pane-${tabName}`);
  if (tabBtn) tabBtn.classList.add("active");
  if (targetPane) targetPane.classList.add("active");
  if (tabName === "gemini" && typeof window.initGeminiTabUI === "function") {
    window.initGeminiTabUI();
  }
  if (tabName === "sheet" && typeof renderAgencySheet === "function") {
    renderAgencySheet();
  }
  if (tabName === "trash" && typeof renderTrashManager === "function") {
    renderTrashManager();
  }
  if ((tabName === "applicants" || tabName === "overview" || tabName === "sheet") && typeof renderApplicantsManager === "function") {
    renderApplicantsManager();
  }
  if ((tabName === "profile" || tabName === "overview" || tabName === "sheet") && typeof renderAdminFolders === "function") {
    renderAdminFolders();
  }
  if ((tabName === "applicants" || tabName === "submissions" || tabName === "overview") && typeof renderAdminPracticeTasksTable === "function") {
    renderAdminPracticeTasksTable();
  }
  if ((tabName === "applicants" || tabName === "submissions" || tabName === "overview") && typeof renderAdminClientProjectsTable === "function") {
    renderAdminClientProjectsTable();
  }
  if ((tabName === "applicants" || tabName === "submissions" || tabName === "overview") && typeof renderAdminSubmissionsQueue === "function") {
    renderAdminSubmissionsQueue();
  }
  if (tabName === "inquiries" && typeof renderInquiriesManager === "function") {
    renderInquiriesManager();
  }
  if (tabName === "copilot") {
    const copilotMsgContainer = document.getElementById("copilot-messages-container");
    if (copilotMsgContainer) copilotMsgContainer.scrollTop = copilotMsgContainer.scrollHeight;
  }
};

// ==========================================================================
// EDITOR PORTAL & REAL-TIME STATUS TRACKER ENGINE
// ==========================================================================

// Switch between Submit Application and Check Status tabs
window.switchPortalTab = function(tab) {
  const btnApply = document.getElementById("tab-btn-apply");
  const btnTrack = document.getElementById("tab-btn-track");
  const viewApply = document.getElementById("portal-view-apply");
  const viewTrack = document.getElementById("portal-view-track");

  if (!btnApply || !btnTrack || !viewApply || !viewTrack) return;

  if (tab === "apply") {
    btnApply.classList.add("active");
    btnTrack.classList.remove("active");
    viewApply.classList.add("active");
    viewApply.classList.remove("hidden");
    viewTrack.classList.remove("active");
    viewTrack.classList.add("hidden");
  } else {
    btnTrack.classList.add("active");
    btnApply.classList.remove("active");
    viewTrack.classList.add("active");
    viewTrack.classList.remove("hidden");
    viewApply.classList.remove("active");
    viewApply.classList.add("hidden");

    const input = document.getElementById("lookup-phone");
    if (input) setTimeout(() => input.focus(), 150);
  }
};

// Modal helpers with tab selection
window.openJoinModal = function(tab = 'apply') {
  const modal = document.getElementById("join-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    switchPortalTab(tab);
  }
};

window.closeJoinModal = function() {
  const modal = document.getElementById("join-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

// Real-Time Application Status Lookup & Stepper Renderer
function performStatusLookup(query) {
  const resultArea = document.getElementById("status-result-area");
  if (!resultArea) return;

  const rawQuery = (query || "").trim().toLowerCase();
  const cleanDigits = rawQuery.replace(/\D/g, "");
  const isEmail = rawQuery.includes("@");

  if (!isEmail && cleanDigits.length < 8) {
    resultArea.innerHTML = `
      <div style="background:#fee2e2; border:1px solid #fca5a5; border-radius:12px; padding:16px; color:#991b1b; font-size:13px; text-align:center;">
        Please enter a valid 10-digit WhatsApp number or email address to check status.
      </div>
    `;
    return;
  }

  // Match against applicants by email or phone digits
  const last10 = cleanDigits.slice(-10);
  const match = applicants.find(a => {
    if (isEmail && a.email && a.email.toLowerCase() === rawQuery) return true;
    const appDigits = (a.phone || "").replace(/\D/g, "");
    return cleanDigits && appDigits && (appDigits === cleanDigits || appDigits.endsWith(last10) || cleanDigits.endsWith(appDigits.slice(-10)));
  });

  if (!match) {
    resultArea.innerHTML = `
      <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:14px; padding:22px; text-align:center; color:#92400e;">
        <div style="font-size:32px; margin-bottom:8px;">🔍</div>
        <h4 style="font-size:16px; font-weight:700; margin-bottom:6px; color:#92400e;">No Application Found for "${rawQuery}"</h4>
        <p style="font-size:13px; color:#b45309; margin-bottom:16px; line-height:1.4;">
          We couldn't locate an application submitted under this account. Please check your details, or submit a new application below to join our editor team.
        </p>
        <button class="primary-btn" onclick="switchPortalTab('apply')" style="padding:10px 20px; font-size:13px; margin:0 auto;">
          <span>Submit Application Now →</span>
        </button>
      </div>
    `;
    return;
  }

  // Determine stage & styling
  const status = match.status || "pending";

  let step1Class = "completed";
  let step2Class = status === "pending" ? "active" : (status === "rejected" ? "rejected" : "completed");
  let step3Class = status === "pending" ? "" : (status === "trial" ? "active" : (status === "selected" ? "completed" : "rejected"));
  let step4Class = status === "selected" ? "completed" : (status === "rejected" ? "rejected" : "");

  let statusBadgeLabel = "⏳ Under Review";
  let statusBadgeClass = "status-pending";
  let alertMessage = "";

  if (status === "pending") {
    statusBadgeLabel = "⏳ Under Review";
    statusBadgeClass = "status-pending";
    alertMessage = `
      <div class="status-msg-box pending">
        <h5 style="font-weight:700; margin-bottom:4px; font-size:14px;">⏳ Step 2: Portfolio Review in Progress</h5>
        <p>Hi <strong>${match.name}</strong>, your application and <strong>${match.specialization}</strong> portfolio are currently being assessed by GanaCuts Visuals. We review submissions within 24–48 hours. Keep your WhatsApp notifications active!</p>
      </div>
    `;
  } else if (status === "trial") {
    statusBadgeLabel = "🎯 Practice Task Assigned";
    statusBadgeClass = "status-trial";
    alertMessage = `
      <div class="status-msg-box trial">
        <h5 style="font-weight:700; margin-bottom:4px; font-size:14px;">🎯 Step 3: Practice Brief & Test Clip Assigned!</h5>
        <p>Congratulations <strong>${match.name}</strong>! Your portfolio passed initial screening. GanaCuts Visuals has assigned you a practice brief. Open your Editor Studio below to access raw footage and submit your work.</p>
      </div>
    `;
  } else if (status === "selected") {
    statusBadgeLabel = "✅ Official Agency Roster";
    statusBadgeClass = "status-selected";
    alertMessage = `
      <div class="status-msg-box selected" style="border: 1px solid rgba(255, 230, 0, 0.4); background: linear-gradient(135deg, rgba(255, 230, 0, 0.1) 0%, rgba(20, 20, 26, 0.95) 100%);">
        <h5 style="font-weight:800; margin-bottom:6px; font-size:15px; color:#ffe600;">👑 Step 4: Welcome to GanaCuts Visuals Roster!</h5>
        <p style="margin-bottom:12px;">Outstanding work, <strong>${match.name}</strong>! You are officially onboarded to the GanaCuts Visuals editor roster. Your personal <strong>Editor Workspace</strong> is unlocked with active commercial client projects, practice briefs, and asset drives.</p>
        <div>
          <a href="/editor" class="primary-btn" style="display:inline-flex; align-items:center; gap:8px; padding:10px 20px; font-size:13px; font-weight:700; text-decoration:none; box-shadow:0 0 16px rgba(217,78,40,0.4);">
            <span>🚀 Enter Editor Workspace ➔</span>
          </a>
        </div>
      </div>
    `;
  } else if (status === "rejected") {
    statusBadgeLabel = "❌ Closed";
    statusBadgeClass = "status-rejected";
    alertMessage = `
      <div class="status-msg-box rejected">
        <h5 style="font-weight:700; margin-bottom:4px; font-size:14px;">Application Status: Not Selected at This Time</h5>
        <p>Thank you for submitting your work, <strong>${match.name}</strong>. While we don't have open client slots matching your current style, your portfolio remains on file as our client roster expands.</p>
      </div>
    `;
  }

  const cleanPhone = (match.phone || "").replace(/\D/g, "");

  resultArea.innerHTML = `
    <div class="status-tracker-card">
      <div class="tracker-header">
        <div>
          <div class="tracker-name-title">${match.name}</div>
          <div class="tracker-specialization">🎬 ${match.specialization} • 📍 ${match.city}</div>
        </div>
        <span class="status-badge ${statusBadgeClass}">${statusBadgeLabel}</span>
      </div>

      <!-- 4-Stage Stepper -->
      <div class="status-stepper">
        <div class="step-item ${step1Class}">
          <div class="step-circle">${step1Class === 'completed' ? '✓' : '1'}</div>
          <div class="step-label">Application Received</div>
        </div>

        <div class="step-item ${step2Class}">
          <div class="step-circle">${step2Class === 'completed' ? '✓' : (step2Class === 'rejected' ? '✕' : '2')}</div>
          <div class="step-label">Portfolio Review</div>
        </div>

        <div class="step-item ${step3Class}">
          <div class="step-circle">${step3Class === 'completed' ? '✓' : (step3Class === 'rejected' ? '✕' : '3')}</div>
          <div class="step-label">Paid Trial Clip</div>
        </div>

        <div class="step-item ${step4Class}">
          <div class="step-circle">${step4Class === 'completed' ? '✓' : (step4Class === 'rejected' ? '✕' : '4')}</div>
          <div class="step-label">Agency Roster</div>
        </div>
      </div>

      ${alertMessage}

      ${match.adminFeedback ? `
        <div style="margin-top:14px; background:#fff; border:1px solid #fed7aa; border-left:4px solid var(--accent-orange); padding:12px 14px; border-radius:10px;">
          <strong style="color:var(--accent-orange); font-size:12px; display:block; margin-bottom:4px;">DIRECT NOTE FROM GANACUTS VISUALS:</strong>
          <p style="font-size:13px; color:var(--text-primary); margin:0;">"${match.adminFeedback}"</p>
        </div>
      ` : ''}

      ${match.assignedProject ? `
        <div style="margin-top:14px; background:#ecfdf5; border:1px solid #a7f3d0; border-left:4px solid #10b981; padding:14px; border-radius:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="color:#065f46; font-size:13px;">ASSIGNED WORK: ${match.assignedProject.title}</strong>
            <span style="font-size:12px; font-weight:700; color:#065f46;">${match.assignedProject.payout || match.rate || '₹1,000'}</span>
          </div>
          <p style="font-size:12px; color:#047857; margin-bottom:10px;">${match.assignedProject.instructions || ''}</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <a href="${match.assignedProject.footageUrl}" target="_blank" class="primary-btn" style="padding:6px 12px; font-size:11px; text-decoration:none;">Download Raw Footage ↗</a>
            <a href="/editor" target="_blank" class="secondary-btn" style="padding:6px 12px; font-size:11px; text-decoration:none;">Open Full Editor Workspace to Submit Draft ↗</a>
          </div>
        </div>
      ` : ''}

      <div style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border-subtle); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div style="font-size:12px; color:var(--text-secondary);">
          <div><strong>Tools:</strong> ${match.tools}</div>
          <div><strong>Expected payment per reel/video:</strong> ${match.rate || 'Negotiable'}</div>
          <div><strong>Account PIN:</strong> ${match.password || '1234'}</div>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="/editor" target="_blank" class="secondary-btn light-btn" style="padding:8px 14px; font-size:12px; text-decoration:none;">
            <span>Editor Portal Dashboard ↗</span>
          </a>
          <a href="mailto:designsbygani@gmail.com?subject=GanaCuts%20Visuals%20Application%20Status" class="primary-btn" style="padding:8px 14px; font-size:12px; text-decoration:none; background:linear-gradient(135deg, #ea4335, #c5221f); border:none;">
            <span>✉️ Email GanaCuts Visuals</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

window.updateModalTools = function() {
  const container = document.getElementById("modal-tool-pills");
  if (!container) return;
  const selected = Array.from(container.querySelectorAll(".tool-pill.selected")).map(p => p.getAttribute("data-tool"));
  const hiddenInput = document.getElementById("apply-tools");
  if (hiddenInput) {
    hiddenInput.value = selected.join(", ") || "Video Editor";
  }
};

// DOM Handlers
document.addEventListener("DOMContentLoaded", () => {
  initData();
  renderPortfolio();

  // Video cinema modal
  const modalClose = document.getElementById("modal-close");
  if (modalClose) modalClose.addEventListener("click", closeCinemaModal);
  const videoModal = document.getElementById("video-modal");
  if (videoModal) {
    videoModal.addEventListener("click", (e) => {
      if (e.target.id === "video-modal") closeCinemaModal();
    });
  }

  // Wire all Join & Status Tracking triggers
  const triggerMap = [
    { id: "join-agency-nav-btn", tab: "apply" },
    { id: "hero-join-team-btn", tab: "apply" },
    { id: "hiring-apply-btn", tab: "apply" },
    { id: "hiring-track-btn", tab: "track" },
    { id: "footer-join-btn", tab: "apply" },
    { id: "footer-track-btn", tab: "track" }
  ];

  triggerMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openJoinModal(item.tab);
      });
    }
  });

  const joinCloseBtn = document.getElementById("join-close-btn");
  if (joinCloseBtn) joinCloseBtn.addEventListener("click", closeJoinModal);

  const joinModal = document.getElementById("join-modal");
  if (joinModal) {
    joinModal.addEventListener("click", (e) => {
      if (e.target.id === "join-modal") closeJoinModal();
    });
  }

  // Status Lookup Form Handler
  const statusLookupForm = document.getElementById("status-lookup-form");
  if (statusLookupForm) {
    statusLookupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = document.getElementById("lookup-phone").value.trim();
      performStatusLookup(phone);
    });
  }

  // Editor Application Submit
  const applyForm = document.getElementById("editor-apply-form");
  if (applyForm) {
    applyForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("apply-name").value.trim();
      const phone = document.getElementById("apply-phone").value.trim();
      const portfolio = document.getElementById("apply-portfolio").value.trim();
      const emailInput = document.getElementById("apply-email");
      const email = (emailInput ? emailInput.value.trim().toLowerCase() : "") || `${name.toLowerCase().replace(/[^a-z0-9]/g, ".")}@gmail.com`;
      const toolsInput = document.getElementById("apply-tools");
      const tools = (toolsInput ? toolsInput.value.trim() : "") || "Premiere Pro, DaVinci Resolve";
      const city = document.getElementById("apply-city") ? document.getElementById("apply-city").value.trim() : "Remote";
      const specialization = document.getElementById("apply-specialization") ? document.getElementById("apply-specialization").value : "Video Editing";
      const rate = document.getElementById("apply-rate") ? document.getElementById("apply-rate").value.trim() : "Standard / Discuss";
      const notes = document.getElementById("apply-notes") ? document.getElementById("apply-notes").value.trim() : "";
      const password = (document.getElementById("apply-password") ? document.getElementById("apply-password").value.trim() : "1234") || "1234";

      const now = new Date();
      const dateFormatted = now.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' });

      const newApp = {
        id: "app_" + Date.now(),
        name,
        email,
        phone,
        city: city || "Remote",
        tools: tools || "Video Editor",
        portfolio,
        specialization: specialization || "Video Editing",
        rate: rate || "Standard / Discuss",
        notes,
        password: password || "1234",
        adminFeedback: "Application received. Portfolio queued for review by GanaCuts Visuals.",
        status: "pending",
        appliedAt: dateFormatted
      };

      applicants.unshift(newApp);
      saveApplicants();

      // Sync to Supabase cloud immediately
      if (typeof syncApplicantToSupabase === 'function') {
        syncApplicantToSupabase(newApp);
      }
      syncApplicantToGoogleSheet(newApp);
      updateAdminUI();
      applyForm.reset();

      // Save editor session
      localStorage.setItem("cutscale_editor_session", JSON.stringify({
        phone: newApp.phone,
        name: newApp.name,
        email: newApp.email,
        ts: Date.now()
      }));

      // Automatically transition to track tab and immediately display applicant status!
      switchPortalTab('track');
      const lookupInput = document.getElementById("lookup-phone");
      if (lookupInput) lookupInput.value = phone;
      performStatusLookup(phone);
    });
  }

  // Admin Tab Switcher
  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      switchAdminTab(tab.getAttribute("data-tab"));
    });
  });

  // Add / Edit Video Form Submit
  const addVideoForm = document.getElementById("dash-add-video-form");
  if (addVideoForm) {
    addVideoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("dash-edit-video-id")?.value.trim();
      const title = document.getElementById("dash-video-title").value.trim();
      const categoryId = document.getElementById("dash-video-category").value;
      const duration = document.getElementById("dash-video-duration").value.trim();
      const thumbnail = document.getElementById("dash-video-thumbnail").value.trim();
      const videoUrl = document.getElementById("dash-video-url").value.trim();

      const cat = categories.find(c => c.id === categoryId);
      const isLongForm = cat ? cat.aspect === "16:9" : false;

      if (editId) {
        const existing = videos.find(v => v.id === editId);
        if (existing) {
          existing.title = title;
          existing.categoryId = categoryId;
          existing.duration = duration || (isLongForm ? "12:00" : "0:45");
          existing.thumbnail = thumbnail;
          existing.videoUrl = videoUrl;
        }
        saveVideos();
        renderPortfolio();
        if (typeof window.cancelEditVideo === "function") window.cancelEditVideo();
        alert("✓ Video updated on live portfolio!");
      } else {
        videos.unshift({
          id: "v_" + Date.now(),
          categoryId,
          title,
          duration: duration || (isLongForm ? "12:00" : "0:45"),
          videoUrl,
          thumbnail
        });

        saveVideos();
        renderPortfolio();
        addVideoForm.reset();
        alert("✓ Video published to live portfolio!");
      }
    });
  }

  // Profile Form Submit
  const profileForm = document.getElementById("dash-profile-form");
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      profile.name = document.getElementById("profile-name").value.trim();
      profile.badge = document.getElementById("profile-badge").value.trim();
      profile.tagline = document.getElementById("profile-tagline").value.trim();
      profile.photo = document.getElementById("profile-photo-url").value.trim();
      profile.waUrl = document.getElementById("profile-wa-url").value.trim();
      const instaInput = document.getElementById("profile-insta-url");
      if (instaInput) profile.instaUrl = instaInput.value.trim();

      saveProfile();
      renderPortfolio();
      alert("✓ Brand profile settings updated successfully!");
    });
  }

  // Backup & Reset
  const exportBtn = document.getElementById("dash-export-json");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ profile, categories, videos, applicants }, null, 2));
      const a = document.createElement("a");
      a.href = dataStr;
      a.download = "cutscale_agency_full_backup.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }

  const resetBtn = document.getElementById("dash-reset-defaults");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (confirm("Reset to default curated CutScale Agency data?")) {
        categories = [...DEFAULT_CATEGORIES];
        videos = [...DEFAULT_VIDEOS];
        applicants = [...DEFAULT_APPLICANTS];
        profile = { ...DEFAULT_PROFILE };
        saveCategories();
        saveVideos();
        saveApplicants();
        saveProfile();
        renderPortfolio();
        alert("Reset complete.");
      }
    });
  }

  // Escape to close modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCinemaModal();
      closeJoinModal();
      const adminModal = document.getElementById("admin-modal");
      if (adminModal) adminModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
});


// ==========================================
// NEW MEMBER APPROVAL WORKFLOW
// ==========================================
window.approveNewMember = async function(id, targetTier = 'normal') {
  const app = applicants.find(a => a.id === id);
  if (!app) return;

  app.status = 'selected';
  app.isApproved = true;
  app.editorTier = targetTier;
  app.adminFeedback = `Approved by GanaCuts Visuals management into ${targetTier.toUpperCase()} editing phase. Welcome aboard!`;

  saveRosterMetadataItem(id, {
    editorTier: targetTier,
    status: 'selected',
    isApproved: true
  });

  saveApplicants();
  if (window.syncApplicantToSupabase) {
    await window.syncApplicantToSupabase(app);
  }
  syncAgencyVaultToSupabase();

  const tierNames = { special: "⭐ Special Editor", normal: "💼 Normal Editor", basic: "🔰 Basic Editor" };
  showToast(`✅ ${app.name} approved & assigned to ${tierNames[targetTier] || targetTier}!`);
  renderApplicantsManager();
  if (typeof updateAdminUI === 'function') updateAdminUI();
  if (window.updateAiCopilotBadge) window.updateAiCopilotBadge();
};

window.approveAllPendingMembers = async function() {
  const pending = applicants.filter(a => a.status === 'pending' || a.isApproved === false);
  if (!pending.length) {
    alert("No pending members waiting for approval.");
    return;
  }
  if (!confirm(`Approve all ${pending.length} new members into Normal Editor phase?`)) return;

  pending.forEach(app => {
    app.status = 'selected';
    app.isApproved = true;
    if (!app.editorTier) app.editorTier = 'normal';
    app.adminFeedback = "Approved by GanaCuts Visuals management. Welcome to the active editing roster!";
    saveRosterMetadataItem(app.id, {
      editorTier: app.editorTier,
      status: 'selected',
      isApproved: true
    });
    if (window.syncApplicantToSupabase) window.syncApplicantToSupabase(app);
  });

  saveApplicants();
  syncAgencyVaultToSupabase();
  showToast(`✅ Approved ${pending.length} new members!`);
  renderApplicantsManager();
  if (typeof updateAdminUI === 'function') updateAdminUI();
  if (window.updateAiCopilotBadge) window.updateAiCopilotBadge();
};


// ==========================================
// GANCUTS AI AGENCY COPILOT (CHATGPT-STYLE)
// Full real-time live access to all 32+ editors,
// new members, pending approvals, client projects, and tools.
// ==========================================

let _copilotChatHistory = [];

window.buildLiveAgencyKnowledgeContext = function() {
  const pending = (applicants || []).filter(a => a.status === 'pending' || a.isApproved === false);
  const special = (applicants || []).filter(a => (a.status !== 'pending' && a.isApproved !== false) && (a.editorTier === 'special' || (!a.editorTier && a.status === 'selected')));
  const normal = (applicants || []).filter(a => (a.status !== 'pending' && a.isApproved !== false) && ((!a.editorTier && a.status !== 'selected') || a.editorTier === 'normal'));
  const basic = (applicants || []).filter(a => (a.status !== 'pending' && a.isApproved !== false) && a.editorTier === 'basic');
  const trashed = (trashApplicants || []).length;

  return `
=== LIVE GANCUTS AGENCY DATABASE SNAPSHOT (${new Date().toLocaleDateString('en-IN')}) ===
Total Active Editors: ${applicants.length}
- ⏳ Pending Approvals / New Members: ${pending.length}
- ⭐ Special Phase Editors: ${special.length}
- 💼 Normal Phase Editors: ${normal.length}
- 🔰 Basic Phase Editors: ${basic.length}
- 🗑️ Recycle Bin (Trash): ${trashed} editors

--- PENDING APPROVAL QUEUE (NEW MEMBERS NEEDING REVIEW) ---
${pending.length ? pending.map((a, i) => `${i+1}. ${a.name} | Email: ${a.email || 'None'} | Phone: ${a.phone || 'None'} | Tools: ${a.tools || 'None specified'} | Portfolio: ${a.portfolio || 'None'} | Applied: ${a.appliedAt || 'Recent'}`).join('\n') : 'No new members awaiting approval.'}

--- COMPLETE ROSTER DETAILS (ALL 32+ EDITORS) ---
${(applicants || []).map((a, i) => {
  const t = a.editorTier || (a.status === 'selected' ? 'special' : (a.status === 'trial' ? 'normal' : 'basic'));
  const toolsStr = [a.tools, a.otherTools].filter(Boolean).join(', ') || 'Not specified';
  const roleStr = (a.role === 'manager' || a.isManager) ? '👑 MANAGER' : 'Editor';
  const notesStr = a.adminDescription || a.notes || 'None';
  return `[${i+1}] ${a.name} (${roleStr}) | Phase: ${t.toUpperCase()} | Status: ${a.status} | Tools: ${toolsStr} | Rate: ${a.rate || 'Standard'} | Email: ${a.email || 'N/A'} | Phone: ${a.phone || 'N/A'} | Notes: ${notesStr}`;
}).join('\n')}

--- COMMERCIAL CLIENT PROJECTS & PRACTICE TASKS ---
Client Projects: ${(clientProjects || []).length}
Practice Assignments: ${(practiceAssignments || []).length}
Agency Asset Folders: ${(profile && profile.agencyFolders ? profile.agencyFolders.length : 0)}
============================================================
`;
};

// Helper: Verify if current view is inside Admin Dashboard for Manager or Master Admin (Gani)
window.isAuthorizedAdminOrManager = function() {
  if (typeof window === 'undefined') return false;
  const pathname = (window.location && window.location.pathname) || '';
  const isAdminPage = pathname.endsWith('/admin') || pathname.endsWith('/admin.html') || pathname.includes('/admin/') || pathname.includes('admin.html');
  const hasAdminDashboard = Boolean(document.getElementById('full-admin-app') && !document.getElementById('full-admin-app').classList.contains('hidden'));

  // Copilot is strictly restricted to the Admin Dashboard page only
  if (!isAdminPage && !hasAdminDashboard) return false;

  // If dashboard is visibly unlocked on admin page, permit immediately
  if (hasAdminDashboard) return true;

  // Must have an active, verified admin/manager session
  try {
    const raw = localStorage.getItem('cutscale_admin_session');
    if (!raw) return false;
    const session = JSON.parse(raw);
    if (!session) return false;
    const email = (session.email || '').toLowerCase().trim();
    const isMaster = email === 'designsbygani@gmail.com' || email.includes('gani') || email.includes('admin') || session.role === 'admin';
    const isManager = Boolean(session.role === 'manager' || session.isManager === true);
    return isMaster || isManager || session.role === 'admin' || session.authProvider === 'google';
  } catch (e) {
    return false;
  }
};

// Real-Time Local Agency Knowledge Fallback Engine
window.generateLocalAgencyCopilotResponse = function(query) {
  const q = (query || '').toLowerCase().trim();
  const allApps = window.applicantsData || (typeof applicants !== 'undefined' ? applicants : []);
  const active = allApps.filter(a => !a.is_deleted && !a.deleted);
  const pending = active.filter(a => a.status === 'pending' || a.isApproved === false || a.is_approved === false);
  const special = active.filter(a => (a.editorTier || a.tier) === 'special');
  const normal = active.filter(a => (a.editorTier || a.tier) === 'normal' || (!a.editorTier && !a.tier && a.status === 'approved'));
  const basic = active.filter(a => (a.editorTier || a.tier) === 'basic');
  const inqs = window.clientInquiries || [];

  // 1. Pending Approvals
  if (q.includes('pending') || q.includes('approval') || q.includes('new member') || q.includes('applicant')) {
    if (pending.length === 0) {
      return `✅ **No Pending Approvals**\nAll ${active.length} editors on the roster are currently approved and active.`;
    }
    let list = pending.slice(0, 10).map((a, i) => `${i + 1}. **${a.name}** — Tools: \`${a.tools || 'General'}\` | Rate: \`${a.rate || 'Standard'}\` | Contact: ${a.phone || a.email || 'N/A'}`).join('\n');
    return `⏳ **Pending Member Approvals (${pending.length} Total)**:\n${list}\n\n*You can review or approve them in the Editors Roster tab.*`;
  }

  // 2. Special Editors
  if (q.includes('special') || q.includes('elite') || q.includes('commercial')) {
    if (special.length === 0) {
      return `⭐ **Special Editor Phase**\nNo editors are currently marked as Special. You can promote editors to Special in the Agency Sheet or Editors Roster tab.`;
    }
    let list = special.map((a, i) => `${i + 1}. **${a.name}** — Tools: \`${a.tools || 'Premiere/AE'}\` | Rate: \`${a.rate || 'Standard'}\` | Specialization: ${a.specialization || 'Video Editing'}`).join('\n');
    return `⭐ **Special Editors (${special.length} Elite Editors)**:\n${list}\n\n*These editors are reserved for top-paying commercial clients & retention-critical projects.*`;
  }

  // 3. Normal Editors
  if (q.includes('normal') || q.includes('core')) {
    let list = normal.slice(0, 15).map((a, i) => `${i + 1}. **${a.name}** — \`${a.tools || 'Premiere'}\` (${a.rate || 'Std'})`).join('\n');
    return `💼 **Normal Phase Editors (${normal.length} Total)**:\n${list}\n\n*Dependable core team handling regular channel deliverables and client reels.*`;
  }

  // 4. Basic Editors
  if (q.includes('basic') || q.includes('junior') || q.includes('trial')) {
    let list = basic.map((a, i) => `${i + 1}. **${a.name}** — \`${a.tools || 'CapCut/Premiere'}\``).join('\n');
    return `🔰 **Basic Phase Editors (${basic.length} Total)**:\n${list || 'None currently in basic phase.'}\n\n*Junior editors undergoing trial edits or skill practice tasks.*`;
  }

  // 5. Software Tools Search
  const softwareMatches = ['3d', 'davinci', 'resolve', 'after effects', 'ae', 'blender', 'premiere', 'capcut', 'photoshop', 'illustrator'];
  const matchedTool = softwareMatches.find(s => q.includes(s));
  if (matchedTool) {
    const matching = active.filter(a => (a.tools || '').toLowerCase().includes(matchedTool) || (a.specialization || '').toLowerCase().includes(matchedTool));
    if (matching.length > 0) {
      let list = matching.slice(0, 10).map((a, i) => `${i + 1}. **${a.name}** (${a.editorTier || 'normal'}) — Tools: \`${a.tools}\` | Rate: \`${a.rate || 'Std'}\``).join('\n');
      return `🛠️ **Editors with ${matchedTool.toUpperCase()} Skills (${matching.length} Found)**:\n${list}`;
    }
  }

  // 6. Name match
  const foundEditor = active.find(a => q.includes((a.name || '').toLowerCase().trim()));
  if (foundEditor) {
    return `👤 **Editor Profile: ${foundEditor.name}**\n- **Tier**: ${foundEditor.editorTier || 'normal'}\n- **Status**: ${foundEditor.is_approved ? 'Approved ✅' : 'Pending ⏳'}\n- **Tools**: \`${foundEditor.tools || 'Premiere Pro'}\`\n- **Languages**: ${foundEditor.languages || 'English'}\n- **Rate**: ${foundEditor.rate || 'Negotiable'}\n- **Phone**: ${foundEditor.phone || 'N/A'}\n- **Email**: ${foundEditor.email || 'N/A'}\n- **Portfolio**: ${foundEditor.portfolio || 'N/A'}`;
  }

  // 7. General Roster & Leads Summary
  return `📊 **GanaCuts Agency Operations Summary**:\n- **Total Editors**: ${active.length} active\n- **⭐ Special Tier**: ${special.length} elite editors\n- **💼 Normal Tier**: ${normal.length} core editors\n- **🔰 Basic Tier**: ${basic.length} junior editors\n- **⏳ Pending Approvals**: ${pending.length} new members\n- **📥 Client Leads**: ${inqs.length} quote inquiries\n\n💡 *Ask me anything like: "Show pending members", "Who knows DaVinci Resolve?", "Show special editors", or an editor's name!*`;
};

window.initAiCopilot = function() {
  // If not on admin dashboard or not authorized admin/manager, PURGE any copilot UI from DOM
  if (!window.isAuthorizedAdminOrManager()) {
    const existingLauncher = document.getElementById("ai-copilot-launcher");
    if (existingLauncher) existingLauncher.remove();
    const existingWindow = document.getElementById("ai-copilot-window");
    if (existingWindow) existingWindow.remove();
    return;
  }

  if (document.getElementById("ai-copilot-launcher")) return;

  // Floating trigger button (Warm agency orange styling)
  const btn = document.createElement("div");
  btn.id = "ai-copilot-launcher";
  btn.onclick = window.toggleAiCopilot;
  btn.style.cssText = "position:fixed; bottom:24px; right:24px; z-index:99998; background:var(--accent-orange, #d94e28); color:#ffffff; border-radius:50px; padding:11px 18px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; box-shadow:0 8px 24px rgba(217,78,40,0.35); font-weight:800; font-size:12.5px; border:none; transition:transform 0.2s, box-shadow 0.2s; user-select:none;";
  btn.innerHTML = `
    <span style="font-size:18px;">🤖</span>
    <span>AI Copilot</span>
    <span id="ai-copilot-badge" style="background:#ef4444; color:#fff; font-size:10px; font-weight:800; padding:1px 6px; border-radius:10px; display:none;">0</span>
  `;
  document.body.appendChild(btn);

  // Chat window container (Clean light agency card)
  const win = document.createElement("div");
  win.id = "ai-copilot-window";
  win.style.cssText = "position:fixed; bottom:84px; right:24px; width:430px; max-width:calc(100vw - 32px); height:600px; max-height:calc(100vh - 110px); background:#ffffff; border:1px solid var(--border-subtle); border-radius:20px; box-shadow:0 20px 50px rgba(18,18,20,0.18); z-index:99999; display:none; flex-direction:column; overflow:hidden; font-family:inherit; color:#121214;";
  win.innerHTML = `
    <!-- Copilot Header (Clean & Minimal) -->
    <div style="background:#f5f2ec; padding:12px 18px; border-bottom:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center;">
      <div style="display:flex; align-items:center; gap:10px;">
        <div style="width:32px; height:32px; border-radius:50%; background:rgba(217,78,40,0.15); color:var(--accent-orange, #d94e28); display:flex; align-items:center; justify-content:center; font-size:16px;">
          🤖
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <strong style="font-size:14px; color:#121214;">GanaCuts AI Copilot</strong>
          <span style="background:rgba(16,185,129,0.12); color:#059669; font-size:9.5px; font-weight:800; padding:2px 7px; border-radius:8px; border:1px solid rgba(16,185,129,0.3);">🟢 READY</span>
        </div>
      </div>
      <div>
        <button type="button" onclick="toggleAiCopilot()" title="Close" style="background:transparent; border:none; color:#5a5a62; font-size:18px; cursor:pointer; padding:4px 8px; line-height:1;">✕</button>
      </div>
    </div>

    <!-- Messages Container -->
    <div id="ai-copilot-messages" style="flex:1; overflow-y:auto; padding:14px; display:flex; flex-direction:column; gap:10px; font-size:12.5px; line-height:1.5; background:#faf8f5;">
    </div>

    <!-- Bottom Input Bar -->
    <div style="background:#ffffff; padding:10px 14px; border-top:1px solid var(--border-subtle); display:flex; gap:8px; align-items:flex-end;">
      <textarea id="ai-copilot-input" rows="1" placeholder="Ask AI Copilot anything about editors, projects, or tasks..." style="flex:1; background:#f5f2ec; color:#121214; border:1px solid var(--border-subtle); border-radius:10px; padding:9px 12px; font-size:12.5px; resize:none; max-height:90px; font-family:inherit; outline:none;" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendAiCopilotMessage();}"></textarea>
      <button type="button" id="ai-copilot-send-btn" onclick="sendAiCopilotMessage()" style="background:var(--accent-orange, #d94e28); border:none; color:#ffffff; border-radius:10px; width:38px; height:38px; display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:15px; flex-shrink:0; box-shadow:0 3px 10px rgba(217,78,40,0.3);">
        🚀
      </button>
    </div>
  `;
  document.body.appendChild(win);
  window.updateAiCopilotBadge();
};

window.toggleAiCopilot = function() {
  const win = document.getElementById("ai-copilot-window");
  if (!win) {
    window.initAiCopilot();
    return window.toggleAiCopilot();
  }
  if (win.style.display === "none" || !win.style.display) {
    win.style.display = "flex";
    const inp = document.getElementById("ai-copilot-input");
    if (inp) setTimeout(() => inp.focus(), 100);
  } else {
    win.style.display = "none";
  }
};

window.updateAiCopilotBadge = function() {
  const badge = document.getElementById("ai-copilot-badge");
  if (!badge) return;
  const pending = (applicants || []).filter(a => a.status === 'pending' || a.isApproved === false);
  if (pending.length > 0) {
    badge.textContent = pending.length;
    badge.style.display = "inline-block";
  } else {
    badge.style.display = "none";
  }
};

window.clearAiCopilotChat = function() {
  _copilotChatHistory = [];
  const msgBox = document.getElementById("ai-copilot-messages");
  if (msgBox) {
    msgBox.innerHTML = `
      <div style="background:#202026; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px 14px; color:#e4e4e7;">
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
          <span style="font-size:16px;">🧹</span>
          <strong style="color:#ffffff; font-size:13px;">Chat Cleared</strong>
        </div>
        <p style="margin:0; color:#a1a1aa; font-size:12px;">
          Conversation history reset. I still have live access to your entire roster and pending members!
        </p>
      </div>
    `;
  }
};

window.sendAiCopilotPreset = function(presetText) {
  const inp = document.getElementById("ai-copilot-input");
  if (inp) inp.value = presetText;
  window.sendAiCopilotMessage(presetText);
};

window.sendAiCopilotMessage = async function(manualText = null) {
  const inp = document.getElementById("ai-copilot-input");
  const text = (manualText !== null ? manualText : (inp ? inp.value : "")).trim();
  if (!text) return;

  if (inp) inp.value = "";

  const msgBox = document.getElementById("ai-copilot-messages");
  if (!msgBox) return;

  // Append User Bubble
  const userDiv = document.createElement("div");
  userDiv.style.cssText = "align-self:flex-end; background:#27272e; border:1px solid rgba(255,255,255,0.12); color:#ffffff; padding:10px 14px; border-radius:14px 14px 2px 14px; max-width:85%; word-break:break-word;";
  userDiv.textContent = text;
  msgBox.appendChild(userDiv);

  // Append Thinking Indicator
  const thinkingId = "copilot-thinking-" + Date.now();
  const thinkingDiv = document.createElement("div");
  thinkingDiv.id = thinkingId;
  thinkingDiv.style.cssText = "align-self:flex-start; background:#202026; border:1px solid rgba(139,92,246,0.3); color:#c084fc; padding:9px 13px; border-radius:14px 14px 14px 2px; max-width:85%; display:flex; align-items:center; gap:8px;";
  thinkingDiv.innerHTML = '<span style="display:inline-block; animation:spin 1s linear infinite;">⏳</span> <span>Copilot is analyzing agency data...</span>';
  msgBox.appendChild(thinkingDiv);
  msgBox.scrollTop = msgBox.scrollHeight;

  const liveContext = window.buildLiveAgencyKnowledgeContext();
  const prompt = `You are GanaCuts AI Copilot, Chief Operations Assistant for GanaCuts Visuals (an elite commercial post-production video editing agency).

LIVE AGENCY DATABASE CONTEXT:
${liveContext}

CONVERSATION HISTORY:
${_copilotChatHistory.slice(-4).map(m => `${m.role === 'user' ? 'Admin/Manager' : 'Copilot'}: ${m.text}`).join('\n')}

USER QUESTION / TASK:
${text}

GUIDELINES:
- You have 100% direct visibility into every single editor, their tier, status, contact email/phone, tools, and admin notes.
- If asked about new members or pending approvals, list them clearly with their tools and contact info.
- If asked about Special/Normal/Basic editors, list the matching editors accurately.
- If asked for recommendations, give sharp, creative operational advice.
- Keep answers structured, highly readable, and concise. Use bolding and markdown bullet points.

Answer:`;

  try {
    const resData = await window.executeUniversalGemini('copilot_chat', { prompt, message: text });
    const res = (resData && typeof resData === 'object' && resData.reply) ? resData.reply : (typeof resData === 'string' ? resData : (resData?.result || ''));
    const thinkingEl = document.getElementById(thinkingId);
    if (thinkingEl) thinkingEl.remove();

    // Append AI Response Bubble (Warm light card)
    const aiDiv = document.createElement("div");
    aiDiv.style.cssText = "align-self:flex-start; background:#ffffff; border:1px solid var(--border-subtle); color:#121214; padding:12px 14px; border-radius:14px 14px 14px 2px; max-width:92%; line-height:1.55; word-break:break-word; box-shadow:0 2px 8px rgba(18,18,20,0.04);";
    
    // Format basic markdown (bold, lists, code)
    let formatted = escapeHtml(res)
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#121214;">$1</strong>')
      .replace(/^\s*[-*]\s+(.*)$/gm, '<li style="margin-left:14px; margin-bottom:3px; color:#121214;">$1</li>')
      .replace(/(?:<li>.*?<\/li>\s*)+/gs, '<ul style="margin:6px 0; padding-left:4px;">$&</ul>')
      .replace(/\n/g, '<br>');

    aiDiv.innerHTML = formatted;
    msgBox.appendChild(aiDiv);
    msgBox.scrollTop = msgBox.scrollHeight;

    _copilotChatHistory.push({ role: 'user', text });
    _copilotChatHistory.push({ role: 'assistant', text: res });
  } catch (err) {
    const thinkingEl = document.getElementById(thinkingId);
    if (thinkingEl) thinkingEl.remove();

    const localReply = window.generateLocalAgencyCopilotResponse ? window.generateLocalAgencyCopilotResponse(text) : null;
    const aiDiv = document.createElement("div");
    aiDiv.style.cssText = "align-self:flex-start; background:#ffffff; border:1px solid var(--border-subtle); color:#121214; padding:12px 14px; border-radius:14px 14px 14px 2px; max-width:92%; line-height:1.55; word-break:break-word; box-shadow:0 2px 8px rgba(18,18,20,0.04);";

    if (localReply) {
      let formatted = escapeHtml(localReply)
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#121214;">$1</strong>')
        .replace(/^\s*[-*]\s+(.*)$/gm, '<li style="margin-left:14px; margin-bottom:3px; color:#121214;">$1</li>')
        .replace(/(?:<li>.*?<\/li>\s*)+/gs, '<ul style="margin:6px 0; padding-left:4px;">$&</ul>')
        .replace(/\n/g, '<br>');
      aiDiv.innerHTML = formatted;
    } else {
      aiDiv.style.borderColor = '#ef4444';
      aiDiv.innerHTML = '<span style="color:#ef4444;">❌ ' + escapeHtml(err.message || 'Error communicating with AI') + '</span>';
    }

    msgBox.appendChild(aiDiv);
    msgBox.scrollTop = msgBox.scrollHeight;
    _copilotChatHistory.push({ role: 'user', text });
    _copilotChatHistory.push({ role: 'assistant', text: localReply || err.message });
  }
};

// Initialize Copilot strictly inside Admin Dashboard for Manager and Admin
if (typeof document !== 'undefined') {
  const bootAdminCopilot = () => {
    if (typeof window.initAiCopilot === 'function') {
      window.initAiCopilot();
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { setTimeout(bootAdminCopilot, 600); });
  } else {
    setTimeout(bootAdminCopilot, 600);
  }
}


// ==========================================
// CLIENT INQUIRIES & LEAD CONVERSION SYSTEM
// ==========================================
window.submitClientQuoteInquiry = async function(inquiryData) {
  if (!inquiryData) return { success: false, error: 'No inquiry data provided' };

  const inquiry = {
    id: "inq_" + Date.now(),
    client_name: inquiryData.name || "Client",
    brand_name: inquiryData.brand || "",
    contact: inquiryData.contact || inquiryData.phone || "",
    email: inquiryData.email || "",
    project_type: inquiryData.projectType || "Short-Form Reels",
    video_count: inquiryData.videoCount || "1-3 Videos",
    budget: inquiryData.budget || "Discuss with Agency",
    footage_link: inquiryData.footageLink || "",
    notes: inquiryData.notes || "",
    status: "new",
    created_at: new Date().toISOString()
  };

  // 1. Cache inquiry locally in admin storage
  try {
    const raw = localStorage.getItem("cutscale_client_inquiries_v1");
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift(inquiry);
    localStorage.setItem("cutscale_client_inquiries_v1", JSON.stringify(arr));
    if (typeof window !== "undefined") window.clientInquiries = arr;
  } catch (e) {}

  // 2. High-reliability cross-device cloud bridge sync (guaranteed multi-device sync across all phones & laptops)
  try {
    const bridgeEndpoints = [
      '/api/sync-applicant',
      'https://editingagencyportfolio.vercel.app/api/sync-applicant'
    ];
    for (const ep of bridgeEndpoints) {
      try {
        const resp = await fetch(ep, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'inquiry', inquiry })
        });
        if (resp.ok) break;
      } catch (err) {}
    }
  } catch (e) {}

  // 3. Save to Supabase cloud table
  if (globalSupabase) {
    try {
      const { error } = await globalSupabase.from('client_inquiries').insert([inquiry]);
      if (error) console.warn("Supabase inquiry insert notice:", error);
    } catch (e) {
      console.warn("Supabase inquiry insert error:", e);
    }
  }

  // Update front inbox if on admin dashboard
  if (typeof renderFrontQuotesInbox === 'function') renderFrontQuotesInbox();
  if (typeof renderInquiriesManager === 'function') renderInquiriesManager();

  return { success: true, inquiry };
};

// ==========================================
// CLIENT INQUIRY MODAL & DIRECT DISPATCH ENGINE
// Direct delivery to Gani via WhatsApp (+91 7075081947) & Email (designsbygani@gmail.com)
// ==========================================

window.openClientQuoteModal = function(prefillType) {
  const modal = document.getElementById("client-quote-modal");
  if (!modal) return;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  if (prefillType) {
    const sel = document.getElementById("quote-project-type");
    if (sel) {
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value.toLowerCase().includes(prefillType.toLowerCase())) {
          sel.selectedIndex = i;
          break;
        }
      }
    }
  }
  const formBox = document.getElementById("quote-form-content");
  const succBox = document.getElementById("quote-success-content");
  if (formBox) formBox.style.display = "block";
  if (succBox) succBox.style.display = "none";
};

window.closeClientQuoteModal = function() {
  const modal = document.getElementById("client-quote-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
};

window.handleClientQuoteSubmit = async function(event) {
  if (event) event.preventDefault();
  const submitBtn = document.getElementById("quote-submit-btn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending Brief...</span>';
  }

  const name = document.getElementById("quote-client-name")?.value.trim() || "";
  const brand = document.getElementById("quote-brand-name")?.value.trim() || "";
  const email = document.getElementById("quote-client-email")?.value.trim() || "";
  const contact = document.getElementById("quote-client-contact")?.value.trim() || "";
  const projectType = document.getElementById("quote-project-type")?.value || "Short-Form Reels";
  const videoCount = document.getElementById("quote-video-count")?.value || "4-8 Videos / Month";
  const budget = document.getElementById("quote-budget")?.value || "Discuss with Agency";
  const footageLink = document.getElementById("quote-footage-link")?.value.trim() || "";
  const notes = document.getElementById("quote-notes")?.value.trim() || "";

  const inquiryData = {
    name, brand, email, contact, projectType, videoCount, budget, footageLink, notes
  };

  await window.submitClientQuoteInquiry(inquiryData);

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>Submit Project Brief ➔</span>';
  }

  // Construct comprehensive formatted WhatsApp brief for agency founder Gani (+91 7075081947)
  const waBrief = `🎬 *NEW VIDEO EDITING BRIEF — GanaCuts Visuals*
━━━━━━━━━━━━━━━━━━━━
👤 *Client Name:* ${name}
🏢 *Brand / Company:* ${brand || 'Personal Brand'}
📱 *Client Phone / WA:* ${contact}
✉️ *Email:* ${email}
🎯 *Service Needed:* ${projectType}
📦 *Monthly Volume:* ${videoCount}
💰 *Estimated Budget:* ${budget}
🔗 *Raw Footage Link:* ${footageLink || 'None provided'}
📝 *Project Vision / Notes:* ${notes || 'Standard project inquiry'}
━━━━━━━━━━━━━━━━━━━━
🚀 *Submitted via GanaCuts Visuals*`;

  const waUrl = "https://wa.me/917075081947?text=" + encodeURIComponent(waBrief);
  const emailSubject = encodeURIComponent("🎬 New Client Video Editing Brief - " + name + (brand ? " (" + brand + ")" : ""));
  const emailBody = encodeURIComponent(waBrief);
  const mailtoUrl = `mailto:designsbygani@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  const formBox = document.getElementById("quote-form-content");
  const succBox = document.getElementById("quote-success-content");
  const succName = document.getElementById("quote-success-name");
  const succWa = document.getElementById("quote-success-wa-link");
  const succEmail = document.getElementById("quote-success-email-link");

  if (succName) succName.textContent = name;
  if (succWa) succWa.href = waUrl;
  if (succEmail) succEmail.href = mailtoUrl;

  if (formBox) formBox.style.display = "none";
  if (succBox) succBox.style.display = "block";

  // Automatically open WhatsApp in new tab so Gani receives it directly without delay
  try {
    window.open(waUrl, "_blank");
  } catch (e) {}
};

// ==========================================
// ADMIN INQUIRIES & CLIENT LEADS MANAGER
// ==========================================
window.clientInquiries = [];
window.activeInquiryFilter = 'all';

window.fetchClientInquiries = async function(force = false) {
  try {
    const cached = localStorage.getItem("cutscale_client_inquiries_v1");
    if (cached) {
      window.clientInquiries = JSON.parse(cached);
    }
  } catch (e) {}

  // 1. Fetch from serverless cloud bridge (cross-device synchronization)
  try {
    const bridgeResp = await fetch('/api/sync-applicant?action=inquiries');
    if (bridgeResp.ok) {
      const bridgeData = await bridgeResp.json();
      if (bridgeData && Array.isArray(bridgeData.inquiries) && bridgeData.inquiries.length > 0) {
        const inqMap = new Map();
        (window.clientInquiries || []).forEach(i => inqMap.set(i.id, i));
        bridgeData.inquiries.forEach(i => inqMap.set(i.id, i));
        window.clientInquiries = Array.from(inqMap.values()).sort((a,b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
        localStorage.setItem("cutscale_client_inquiries_v1", JSON.stringify(window.clientInquiries));
      }
    }
  } catch (bErr) {}

  // 2. Fetch from Supabase cloud database
  if (globalSupabase) {
    try {
      const { data, error } = await globalSupabase
        .from('client_inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) {
        const inqMap = new Map();
        (window.clientInquiries || []).forEach(i => inqMap.set(i.id, i));
        data.forEach(i => inqMap.set(i.id, i));
        window.clientInquiries = Array.from(inqMap.values()).sort((a,b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
        localStorage.setItem("cutscale_client_inquiries_v1", JSON.stringify(window.clientInquiries));
      }
    } catch (err) {
      console.warn("Supabase fetch inquiries error:", err);
    }
  }

  window.updateInquiryBadges();
  if (typeof renderFrontQuotesInbox === "function") {
    renderFrontQuotesInbox();
  }
  if (typeof renderInquiriesManager === "function") {
    renderInquiriesManager();
  }
};

// ==========================================
// FRONT & CENTER QUOTES INBOX (ADMIN OVERVIEW)
// Shows directly on Admin Studio Overview — zero tab clicking needed!
// ==========================================
window.renderFrontQuotesInbox = function() {
  const container = document.getElementById("front-quotes-list-container");
  const countEl = document.getElementById("front-inq-count");
  if (!container) return;

  const inqs = window.clientInquiries || [];
  if (countEl) countEl.textContent = inqs.length;

  if (inqs.length === 0) {
    container.innerHTML = `
      <div style="background:#f8fafc; border:1px dashed #cbd5e1; border-radius:14px; padding:24px 20px; text-align:center;">
        <span style="font-size:28px; display:block; margin-bottom:8px;">📬</span>
        <h5 style="font-size:14px; font-weight:700; color:#1e293b; margin:0 0 4px;">No incoming project quotes yet</h5>
        <p style="font-size:12px; color:#64748b; margin:0 0 12px;">When clients submit a quote from your landing page, their name, budget, and direct WhatsApp contact will appear right here automatically.</p>
        <button type="button" class="secondary-btn light-btn" onclick="seedSampleQuoteForTesting()" style="font-size:11.5px; padding:4px 12px;">+ Test Sample Quote</button>
      </div>`;
    return;
  }

  container.innerHTML = inqs.slice(0, 5).map(inq => {
    const rawContact = inq.contact || "";
    const cleanPhone = rawContact.replace(/\D/g, "");
    const waText = encodeURIComponent(`Hi ${inq.client_name || ''}, this is Gana from GanaCuts Visuals regarding your project quote for ${inq.project_type || 'video editing'}.`);
    const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=${waText}` : '#';
    const emailLink = inq.email ? `mailto:${inq.email}?subject=${encodeURIComponent("GanaCuts Visuals - Proposal for " + (inq.brand_name || inq.client_name || "Your Brand"))}` : '#';
    const dateStr = inq.created_at ? new Date(inq.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent';

    const statusBadgeStyle = inq.status === 'contacted' ? 'background:#dcfce7; color:#15803d; border:1px solid #86efac;'
      : inq.status === 'in_progress' ? 'background:#dbeafe; color:#1d4ed8; border:1px solid #93c5fd;'
      : inq.status === 'closed' ? 'background:#f1f5f9; color:#475569; border:1px solid #cbd5e1;'
      : 'background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5;';

    const statusLabel = inq.status === 'contacted' ? '✓ Contacted'
      : inq.status === 'in_progress' ? '⏳ In Progress'
      : inq.status === 'closed' ? 'Closed'
      : '🔥 New Quote';

    return `
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; padding:16px; margin-bottom:12px; transition:box-shadow 0.2s;" onmouseenter="this.style.boxShadow='0 4px 14px rgba(0,0,0,0.06)'" onmouseleave="this.style.boxShadow='none'">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
              <span style="font-size:11px; font-weight:800; padding:2px 8px; border-radius:6px; ${statusBadgeStyle}">${statusLabel}</span>
              <span style="font-size:11.5px; color:#64748b;">${dateStr}</span>
            </div>
            <h4 style="font-size:16px; font-weight:800; color:#0f172a; margin:0;">
              ${escapeHtml(inq.client_name || 'Client')} ${inq.brand_name ? `<span style="color:#64748b; font-size:13.5px; font-weight:600;">(${escapeHtml(inq.brand_name)})</span>` : ''}
            </h4>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <select onchange="updateInquiryStatus('${inq.id}', this.value)" style="background:#ffffff; color:#0f172a; border:1px solid #cbd5e1; border-radius:8px; padding:4px 8px; font-size:11.5px; font-weight:600;">
              <option value="new" ${inq.status === 'new' ? 'selected' : ''}>New Quote</option>
              <option value="contacted" ${inq.status === 'contacted' ? 'selected' : ''}>Contacted</option>
              <option value="in_progress" ${inq.status === 'in_progress' ? 'selected' : ''}>In Progress</option>
              <option value="closed" ${inq.status === 'closed' ? 'selected' : ''}>Closed</option>
            </select>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; font-size:12px; margin-bottom:10px;">
          <div><strong style="color:#64748b;">Service:</strong> <span style="color:#0f172a; font-weight:700;">${escapeHtml(inq.project_type || 'Short-Form Reels')}</span></div>
          <div><strong style="color:#64748b;">Volume:</strong> <span style="color:#0f172a;">${escapeHtml(inq.video_count || '1-3 Videos')}</span></div>
          <div><strong style="color:#64748b;">Stated Budget:</strong> <span style="color:#059669; font-weight:800; font-size:12.5px;">${escapeHtml(inq.budget || 'Custom')}</span></div>
          <div><strong style="color:#64748b;">Client Phone/WA:</strong> <span style="color:#0f172a; font-weight:600;">${escapeHtml(inq.contact || 'N/A')}</span></div>
          <div><strong style="color:#64748b;">Email:</strong> <span style="color:#0f172a;">${escapeHtml(inq.email || 'N/A')}</span></div>
          ${inq.footage_link ? `<div><strong style="color:#64748b;">Footage Link:</strong> <a href="${escapeHtml(inq.footage_link)}" target="_blank" rel="noopener" style="color:#2563eb; text-decoration:underline; font-weight:600;">Open Cloud Link ➔</a></div>` : ''}
        </div>

        ${inq.notes ? `
          <div style="background:#ffffff; border:1px solid #e2e8f0; border-left:3px solid #2563eb; border-radius:8px; padding:8px 12px; font-size:12.5px; color:#334155; line-height:1.5; margin-bottom:10px;">
            <strong style="color:#2563eb; font-size:11px; text-transform:uppercase; display:block; margin-bottom:2px;">Client Vision / Notes:</strong>
            ${escapeHtml(inq.notes)}
          </div>` : ''}

        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" class="primary-btn" style="background:#25d366; border:none; padding:5px 12px; font-size:11.5px; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:5px; box-shadow:0 2px 6px rgba(37,211,102,0.25);"><span>💬 WhatsApp Client</span></a>` : ''}
          ${cleanPhone ? `<a href="tel:${cleanPhone}" class="secondary-btn light-btn" style="padding:5px 12px; font-size:11.5px; font-weight:600; text-decoration:none; display:inline-flex; align-items:center; gap:5px;"><span>📞 Call Client</span></a>` : ''}
          ${inq.email ? `<a href="${emailLink}" class="secondary-btn light-btn" style="padding:5px 12px; font-size:11.5px; font-weight:600; text-decoration:none; display:inline-flex; align-items:center; gap:5px;"><span>✉️ Email Client</span></a>` : ''}
          <button type="button" class="secondary-btn light-btn" onclick="draftAiProposalForInquiry('${inq.id}')" style="background:rgba(124,58,237,0.08); border-color:rgba(124,58,237,0.25); color:#7c3aed; padding:5px 12px; font-size:11.5px; font-weight:700; display:inline-flex; align-items:center; gap:5px;">
            <span>✨ Draft Proposal</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
};

window.seedSampleQuoteForTesting = function() {
  const sample = {
    name: "Alex Vance",
    brand: "Vance Fitness",
    contact: "+91 9876543210",
    email: "alex@vancefitness.com",
    projectType: "Short-Form Reels",
    videoCount: "8-12 Videos / Month",
    budget: "$1,500 - $2,500 / Month",
    footageLink: "https://drive.google.com/drive/folders/sample",
    notes: "Need fast-paced Hormozi-style reels with sound design and kinetic captions. Looking for high retention cuts."
  };
  window.submitClientQuoteInquiry(sample).then(() => {
    if (typeof showToast === 'function') showToast("✓ Sample quote added to inbox!");
    window.renderFrontQuotesInbox();
  });
};

window.updateInquiryBadges = function() {
  const inqs = window.clientInquiries || [];
  const total = inqs.length;
  const newCount = inqs.filter(i => (i.status || 'new') === 'new').length;
  const contactedCount = inqs.filter(i => i.status === 'contacted').length;
  const progressCount = inqs.filter(i => i.status === 'in_progress').length;
  const closedCount = inqs.filter(i => i.status === 'closed').length;

  const badge = document.getElementById("dash-inquiries-badge");
  if (badge) badge.textContent = newCount > 0 ? (newCount + " New") : total;

  const countAll = document.getElementById("inq-count-all");
  const countNew = document.getElementById("inq-count-new");
  const countContacted = document.getElementById("inq-count-contacted");
  const countProgress = document.getElementById("inq-count-progress");
  const countClosed = document.getElementById("inq-count-closed");

  if (countAll) countAll.textContent = total;
  if (countNew) countNew.textContent = newCount;
  if (countContacted) countContacted.textContent = contactedCount;
  if (countProgress) countProgress.textContent = progressCount;
  if (countClosed) countClosed.textContent = closedCount;
};

window.filterInquiries = function(status, btn) {
  window.activeInquiryFilter = status;
  document.querySelectorAll(".inquiry-filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderInquiriesManager();
};

window.updateInquiryStatus = async function(inquiryId, newStatus) {
  const list = window.clientInquiries || [];
  const inq = list.find(i => i.id === inquiryId);
  if (!inq) return;

  inq.status = newStatus;
  localStorage.setItem("cutscale_client_inquiries_v1", JSON.stringify(list));

  if (globalSupabase) {
    try {
      await globalSupabase.from('client_inquiries').update({ status: newStatus }).eq('id', inquiryId);
    } catch (e) {
      console.warn("Supabase inquiry update notice:", e);
    }
  }

  window.updateInquiryBadges();
  renderInquiriesManager();
};

window.renderInquiriesManager = function() {
  const container = document.getElementById("admin-inquiries-list");
  if (!container) return;

  window.updateInquiryBadges();
  const filter = window.activeInquiryFilter || 'all';
  let list = window.clientInquiries || [];

  if (filter !== 'all') {
    list = list.filter(i => (i.status || 'new') === filter);
  }

  if (list.length === 0) {
    container.innerHTML = '<div style="background:#1c1c22; border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:36px 20px; text-align:center;">' +
      '<span style="font-size:32px; display:block; margin-bottom:10px;">📥</span>' +
      '<h4 style="font-size:16px; font-weight:700; color:#fff; margin-bottom:6px;">No ' + (filter === 'all' ? '' : filter) + ' client inquiries found</h4>' +
      '<p style="font-size:13px; color:#888894; margin:0;">Client project briefs submitted through the website will appear here in real-time.</p>' +
      '</div>';
    return;
  }

  container.innerHTML = list.map(inq => {
    const rawContact = inq.contact || "";
    const cleanPhone = rawContact.replace(/\D/g, "");
    const waLink = cleanPhone ? ("https://wa.me/" + cleanPhone + "?text=" + encodeURIComponent("Hi " + (inq.client_name || "") + ", this is GanaCuts Visuals regarding your video editing inquiry.")) : '#';
    const emailLink = inq.email ? ("mailto:" + inq.email + "?subject=" + encodeURIComponent("GanaCuts Visuals - Video Project Proposal for " + (inq.brand_name || inq.client_name || "Your Brand"))) : '#';
    const dateStr = inq.created_at ? new Date(inq.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent';

    const statusBadgeClass = inq.status === 'contacted' ? 'inquiry-badge-contacted'
      : inq.status === 'in_progress' ? 'inquiry-badge-progress'
      : inq.status === 'closed' ? 'inquiry-badge-closed'
      : 'inquiry-badge-new';

    const statusLabel = inq.status === 'contacted' ? 'Contacted'
      : inq.status === 'in_progress' ? 'In Progress'
      : inq.status === 'closed' ? 'Closed'
      : 'New Inquiry';

    return '<div class="inquiry-card">' +
      '<div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">' +
        '<div>' +
          '<div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">' +
            '<span class="badge-mini ' + statusBadgeClass + '" style="padding:2px 8px; border-radius:6px; font-size:11px; font-weight:800;">' + statusLabel + '</span>' +
            '<span style="font-size:12px; color:#888894;">' + dateStr + '</span>' +
          '</div>' +
          '<h3 style="font-size:17px; font-weight:800; color:#ffffff; margin:0;">' +
            escapeHtml(inq.client_name || 'Client') + (inq.brand_name ? ' <span style="color:#a0a0ab; font-size:14px; font-weight:500;">(' + escapeHtml(inq.brand_name) + ')</span>' : '') +
          '</h3>' +
        '</div>' +
        '<div style="display:flex; align-items:center; gap:8px;">' +
          '<select onchange="updateInquiryStatus(\'' + inq.id + '\', this.value)" style="background:#24242c; color:#ffffff; border:1px solid rgba(255,255,255,0.15); border-radius:8px; padding:5px 10px; font-size:12px;">' +
            '<option value="new" ' + (inq.status === 'new' ? 'selected' : '') + '>New</option>' +
            '<option value="contacted" ' + (inq.status === 'contacted' ? 'selected' : '') + '>Contacted</option>' +
            '<option value="in_progress" ' + (inq.status === 'in_progress' ? 'selected' : '') + '>In Progress</option>' +
            '<option value="closed" ' + (inq.status === 'closed' ? 'selected' : '') + '>Closed</option>' +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:10px; background:#141418; border-radius:10px; padding:12px; font-size:12.5px;">' +
        '<div><strong style="color:#a0a0ab;">Project:</strong> <span style="color:#ffffff;">' + escapeHtml(inq.project_type || 'Short-Form') + '</span></div>' +
        '<div><strong style="color:#a0a0ab;">Volume:</strong> <span style="color:#ffffff;">' + escapeHtml(inq.video_count || 'Standard') + '</span></div>' +
        '<div><strong style="color:#a0a0ab;">Budget:</strong> <span style="color:#34d399; font-weight:700;">' + escapeHtml(inq.budget || 'Custom') + '</span></div>' +
        '<div><strong style="color:#a0a0ab;">Phone/WA:</strong> <span style="color:#ffffff;">' + escapeHtml(inq.contact || 'N/A') + '</span></div>' +
        '<div><strong style="color:#a0a0ab;">Email:</strong> <span style="color:#ffffff;">' + escapeHtml(inq.email || 'N/A') + '</span></div>' +
        (inq.footage_link ? ('<div><strong style="color:#a0a0ab;">Footage:</strong> <a href="' + escapeHtml(inq.footage_link) + '" target="_blank" rel="noopener" style="color:#60a5fa; text-decoration:underline;">Open Link ➔</a></div>') : '') +
      '</div>' +

      (inq.notes ? ('<div style="background:#18181c; border:1px solid rgba(255,255,255,0.06); border-radius:8px; padding:10px 14px; font-size:13px; color:#d1d1d8; line-height:1.5;">' +
        '<strong style="color:#f97316; font-size:11px; text-transform:uppercase; display:block; margin-bottom:3px;">Client Vision / Notes:</strong>' +
        escapeHtml(inq.notes) +
      '</div>') : '') +

      '<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-top:4px;">' +
        (cleanPhone ? ('<a href="' + waLink + '" target="_blank" rel="noopener" class="primary-btn" style="background:#25d366; border:none; padding:6px 14px; font-size:12px; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:5px;"><span>💬 WhatsApp Client</span></a>') : '') +
        (inq.email ? ('<a href="' + emailLink + '" class="secondary-btn light-btn" style="padding:6px 14px; font-size:12px; text-decoration:none; display:inline-flex; align-items:center; gap:5px;"><span>✉️ Email Client</span></a>') : '') +
        '<button type="button" class="secondary-btn light-btn" onclick="draftAiProposalForInquiry(\'' + inq.id + '\')" style="background:rgba(139,92,246,0.15); border-color:rgba(139,92,246,0.35); color:#c084fc; padding:6px 14px; font-size:12px; font-weight:700; display:inline-flex; align-items:center; gap:5px;">' +
          '<span>✨ Draft AI Proposal</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  }).join('');
};

window.draftAiProposalForInquiry = async function(inquiryId) {
  const list = window.clientInquiries || [];
  const inq = list.find(i => i.id === inquiryId);
  if (!inq) return;

  const prompt = "You are the Creative Director of GanaCuts Visuals.\n" +
    "Write a high-converting, professional, and crisp video editing proposal email directly to this client:\n\n" +
    "CLIENT INQUIRY:\n" +
    "- Client Name: " + (inq.client_name || 'Client') + "\n" +
    "- Brand: " + (inq.brand_name || 'Your Brand') + "\n" +
    "- Project Type: " + (inq.project_type || 'Video Editing') + "\n" +
    "- Video Volume: " + (inq.video_count || 'Standard Batch') + "\n" +
    "- Budget Stated: " + (inq.budget || 'Standard') + "\n" +
    "- Client Notes: " + (inq.notes || 'Interested in video editing services') + "\n" +
    "- Footage Link: " + (inq.footage_link || 'Provided') + "\n\n" +
    "GUIDELINES:\n" +
    "- Warm, direct, elite agency tone.\n" +
    "- Explain our 4-step workflow (Footage brief -> 48h rough cut -> sound & color polish -> 4K delivery).\n" +
    "- Provide a clear, structured pricing & timeline recommendation fitting their stated budget.\n" +
    "- End with a clean call-to-action inviting them to a WhatsApp or Google Meet kickoff.\n" +
    "- Sign off as: Founder & Creative Director | GanaCuts Visuals";

  window.switchAdminTab('copilot');
  const container = document.getElementById("copilot-messages-container");
  if (container) {
    const userBubble = document.createElement("div");
    userBubble.className = "copilot-bubble-user";
    userBubble.textContent = "Draft a custom proposal for " + inq.client_name + " (" + (inq.brand_name || inq.project_type) + ")";
    container.appendChild(userBubble);

    const aiBubble = document.createElement("div");
    aiBubble.className = "copilot-bubble-ai";
    aiBubble.innerHTML = '<em>Drafting executive proposal with Gemini AI...</em>';
    container.appendChild(aiBubble);
    container.scrollTop = container.scrollHeight;

    try {
      const res = await window.executeUniversalGemini('copilot_chat', { prompt, message: prompt });
      const reply = res?.reply || res?.result || "Proposal draft complete.";
      aiBubble.innerHTML = '<strong style="color:#d94e28;">✨ Generated Client Proposal:</strong><br><br>' + escapeHtml(reply).replace(/\n/g, '<br>');
    } catch (e) {
      aiBubble.innerHTML = '<span style="color:#ef4444;">Failed to generate proposal: ' + escapeHtml(e.message) + '</span>';
    }
    container.scrollTop = container.scrollHeight;
  }
};

// ==========================================
// AGENCY COPILOT CHAT ENGINE
// ==========================================
window.handleCopilotSubmit = async function(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("copilot-input");
  if (!input) return;
  const message = input.value.trim();
  if (!message) return;
  input.value = "";
  await window.sendCopilotMessage(message);
};

window.quickSendCopilot = async function(text) {
  await window.sendCopilotMessage(text);
};

window.sendCopilotMessage = async function(message) {
  const container = document.getElementById("copilot-messages-container");
  if (!container) return;

  const userBubble = document.createElement("div");
  userBubble.className = "copilot-bubble-user";
  userBubble.textContent = message;
  container.appendChild(userBubble);
  container.scrollTop = container.scrollHeight;

  const aiBubble = document.createElement("div");
  aiBubble.className = "copilot-bubble-ai";
  aiBubble.innerHTML = '<em>Thinking with Gemini AI...</em>';
  container.appendChild(aiBubble);
  container.scrollTop = container.scrollHeight;

  const apps = window.applicantsData || [];
  const activeApps = apps.filter(a => !a.deleted);
  const specialCount = activeApps.filter(a => a.editorTier === 'special' || a.tier === 'special').length;
  const normalCount = activeApps.filter(a => a.editorTier === 'normal' || a.tier === 'normal').length;
  const basicCount = activeApps.filter(a => a.editorTier === 'basic' || a.tier === 'basic').length;
  const inqs = window.clientInquiries || [];

  const rosterSummary = activeApps.slice(0, 15).map(a => a.name + " (" + (a.editorTier || 'normal') + ", tools: " + (a.tools || 'Premiere') + ", rate: " + (a.rate || 'std') + ")").join('; ');
  const inquiriesSummary = inqs.slice(0, 5).map(i => i.client_name + ": " + i.project_type + " (" + (i.budget || 'budget') + ")").join('; ');

  const agencyContext = {
    totalEditors: activeApps.length,
    specialCount, normalCount, basicCount,
    rosterSummary, inquiriesSummary
  };

  try {
    const res = await window.executeUniversalGemini('copilot_chat', {
      message,
      agencyContext
    });

    const reply = res?.reply || res?.result || "I apologize, I didn't receive a response.";
    aiBubble.innerHTML = escapeHtml(reply).replace(/\n/g, '<br>');
  } catch (err) {
    const localReply = window.generateLocalAgencyCopilotResponse ? window.generateLocalAgencyCopilotResponse(message) : null;
    if (localReply) {
      let formatted = escapeHtml(localReply)
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#121214;">$1</strong>')
        .replace(/^\s*[-*]\s+(.*)$/gm, '<li style="margin-left:14px; margin-bottom:3px; color:#121214;">$1</li>')
        .replace(/(?:<li>.*?<\/li>\s*)+/gs, '<ul style="margin:6px 0; padding-left:4px;">$&</ul>')
        .replace(/\n/g, '<br>');
      aiBubble.innerHTML = formatted;
    } else {
      aiBubble.innerHTML = '<span style="color:#ef4444;">Error calling Gemini AI: ' + escapeHtml(err.message) + '</span>';
    }
  }
  container.scrollTop = container.scrollHeight;
};

window.clearCopilotChat = function() {
  const container = document.getElementById("copilot-messages-container");
  if (container) {
    container.innerHTML = '<div class="copilot-bubble-ai"><strong>👋 Chat Cleared.</strong> How can I help you manage the agency today?</div>';
  }
};

// Prime client inquiries and Gemini tab UI on page boot
if (typeof window !== "undefined") {
  setTimeout(() => {
    if (typeof window.fetchClientInquiries === "function") {
      window.fetchClientInquiries();
    }
    if (typeof window.initGeminiTabUI === "function") {
      window.initGeminiTabUI();
    }
  }, 1000);
}
