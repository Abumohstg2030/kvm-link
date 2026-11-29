/* ============================================================
   KVM Link site — the only file you need to edit.
   Everything here is public (it ships to every visitor's browser).
   The Supabase anon key is meant to be public; the database
   rules in supabase/schema.sql are what keep the data safe.
   ============================================================ */
window.KVM_CONFIG = {
  // Supabase > Project Settings > API
  supabaseUrl: "https://ddsqaqozwtvaoalnsjht.supabase.co/rest/v1/",
  supabaseAnonKey: "sb_publishable_oXE_-6fDBbsvY_LMO9QK_A_LwDKboxT",

  // Direct links to the files attached to a GitHub Release.
  // Format: https://github.com/<user>/<repo>/releases/download/<tag>/<file>
  downloads: {
    windows: "https://github.com/Abumohstg2030/kvm-link/releases/download/v1.0.0/KVM.Link_0.2.0_x64-setup.exe",
    android: "https://github.com/Abumohstg2030/kvm-link/releases/download/v1.0.0/KVM-Launcher.apk",
  },

  // Shown as the version badge on the download page.
  version: "v1.0.0",

  // Optional: path or URL of a real screenshot of the Windows app.
  // When this is set, the interactive mockup on the home page is replaced by the image.
  // Example: "assets/screenshot.png"
  showcaseScreenshot: "",
};
