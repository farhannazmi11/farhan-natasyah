// ============================================================
//  EDIT THIS FILE — all wedding details live here.
//  Everything below is placeholder text; replace with your own.
// ============================================================
window.CONFIG = {

  groomSide: true, // true = show groom's side first, false = bride's side first

  // Short names shown on the envelope & cover
  brideShort: "Natasyah",
  groomShort: "Farhan",

  // Full names shown inside the invitation
  brideFull: "Puteri Natasyah",
  groomFull: "Farhan Nazmi",

  // Hosts — one [ ... ] group per family; names in a group are joined with "&"
  hosts: [
    ["Norazah Abdul Rashid", "Keluarga"],
  ],

  // Event date & time (local Malaysia time, 24h format)
  date: "2027-11-20",
  startTime: "11:00",
  endTime: "16:00",

  // Venue
  venueName: [
    "Bizmilla Wedding Centre"
  ],
  venueAddress: [
    "Level 2 & 3 The Place @, Jalan USJ 25/1, One City,",
    "47650 Subang Jaya",
  ],
  venueShort: "One City, Selangor", // shown on the map & RSVP page6
  // Venue location for the Google Maps & Waze buttons
  lat: 3.0212566,
  lng: 101.580574,
  // Opens the venue's own Google Maps page (name, photos, reviews, Directions).
  googleMaps: "https://maps.app.goo.gl/gA4dbkicqE1TJH6Y8",

  // Programme (Atur Cara Majlis)
  schedule: [
    { label: "Jamuan Makan", labelEn: "Reception", time: "11.00 pagi - 4.00 petang", timeEn: "11.00 am – 4.00 pm" },
    { label: "Ketibaan Pengantin", labelEn: "Arrival of the Bride & Groom", time: "12.30 tengah hari", timeEn: "12.30 pm" },
  ],

  // RSVP
  rsvpDeadline: "2027-09-20",
  maxPax: 2, // max guests per RSVP (guests type a number from 1 to this)
  // Time slots guests choose from. Use [] to skip the slot question.
  slots: ["11:00 AM - 2:00 PM", "2:00 PM - 4:00 PM"],

  // Contacts — phone in international format, no + or spaces (6012... not 012...).
  // Each contact gets a Call button and a WhatsApp button. Use \n in role for a line break.
  contacts: [
    { name: "Norazah", role: "Ibu Pengantin\nLelaki", roleEn: "Mother of the Groom", phone: "PLACEHOLDER" },
    { name: "Najwa", role: "Adik Pengantin\nLelaki", roleEn: "Sister of the Bride", phone: "PLACEHOLDER" },
  ],

  // Photo gallery — 9 photos shown in the painted frames, saved as
  // site/assets/gallery/1.jpg ... 9.jpg (order: left to right, top to bottom).
  // The frames are 4:5, so 1080 x 1350 px fits best; taller photos (e.g.
  // 1080 x 1920) are cropped in the frame but shown whole when tapped.
  // Missing photos leave the frame empty.
  // Set to [] to hide the gallery.
  // HIDDEN for now — to show the gallery, delete "[], // " on the next line.
  gallery: [], // [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `assets/gallery/${n}.jpg`),
  // gallery: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `assets/gallery/${n}.jpg`), // [], 

  // Show the Hadiah (gifts) section? Set to true to bring it back.
  showGifts: false,

  // Gifts (Hadiah) — wishlist checklist and delivery address.
  gift: {
    // Wishlist checklist: guests tick an item they will buy (anonymously),
    // so nobody buys the same thing twice. Each item: name, optional note,
    // and a Shopee (or any shop) link. Don't rename an item after guests have
    // ticked it — the tick is saved against the name.
    wishlist: [
      { name: "Bosch 108-in-1 Tool Kit", note: "Household tool set", link: "https://shopee.com.my/BOSCH-108-In-1-Multi-Function-Household-Tool-Kit-2607002788-i.12851682.772468267?extraParams=%7B%22display_model_id%22%3A40352982774%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Clothes Drying Rack", note: "Stainless steel, foldable", link: "https://shopee.com.my/304-Stainless-Steel-Clothes-Rack-Foldable-Mobility-Cloth-Drying-Rack-Suitable-for-Clothes-ShoesRak-Penyidai-Baju-Ampaian-i.159912769.27245104527?extraParams=%7B%22display_model_id%22%3A346105537178%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Rice Cooker", note: "Toshiba 5L", link: "https://shopee.com.my/TOSHIBA-5L-Multi-Function-Rice-Cooker-Easy-Cooking-Series-Non-Stick-Cooking-Pot-Mee-Pot-Cooker-Steamer-i.1177039009.45967833167?extraParams=%7B%22display_model_id%22%3A326508252084%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Cordless Vacuum", note: "PerySmith K2 Max II", link: "https://shopee.com.my/PerySmith-K2-Max-II-No.-1-Cordless-Vacuum-Cleaner-Xtreme-Series-(Mop-Bed-Brush-Wet-Dry-Vacum-Cleaner-Kaden)-i.130925376.6339518885?extraParams=%7B%22display_model_id%22%3A160670925152%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Blender", note: "Philips 700W", link: "https://shopee.com.my/Philips-700W-Blender-ProBlend-Crush-Technology-HR2221-01-HR2221-i.49743442.5937845503?extraParams=%7B%22display_model_id%22%3A50582516649%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Dinnerware Set", note: "24-piece porcelain", link: "https://shopee.com.my/Mysteryhero24PCS-Porcelain-Bohemia-Glassware-Dinnerware-Dinner-Set-Pinggan-Cawan-Kaca-Set-Raya-Opal-Kaca-Ceramic-Keramik-i.14958642.54517608837?extraParams=%7B%22display_model_id%22%3A406491246685%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Cordless Spin Scrubber", note: "HOTO, waterproof", link: "https://shopee.com.my/HOTO-Cordless-Electric-Spin-Scrubber-Brush-IPX7-Waterproof-Bathroom-Cleaning-Rechargeable-USB-C-i.1381482809.28014138498?extraParams=%7B%22display_model_id%22%3A99664425413%2C%22model_selection_logic%22%3A3%7D" },
      { name: "Surge Protector", note: "Belkin 4-outlet, twin pack", link: "https://shopee.com.my/BELKIN-BSV400AF2M-4-OUTLET-2M-SURGE-PROTECTION-SINGLE-PACK-TWIN-PACK-i.20108462.45802850123?extraParams=%7B%22display_model_id%22%3A440272325144%2C%22model_selection_logic%22%3A3%7D" },
    ],
    // Address for wishlist deliveries (shown so guests can ship gifts directly).
    // Set to "" to hide.
    deliveryAddress: "PLACEHOLDER",
    deliveryName: "PLACEHOLDER",
    deliveryPhone: "", // add a phone number for the courier, or leave "" to hide
  },

  // Google Apps Script Web App URL (see README.md, step 2).
  // Leave empty to run in demo mode (data saved only in this browser).
  scriptUrl: "https://script.google.com/macros/s/AKfycbxM2Wp32WxzUoixNV_lVdbSYjC60ucrzo_Sqgm-L6omoNxASQwFTD9V2n8LW6eVcig0Tw/exec",

  // Optional background music — put an mp3 at this path, or set to "".
  music: "assets/music.mp3",
};
