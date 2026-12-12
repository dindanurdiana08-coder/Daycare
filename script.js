const I18N = {
  en: {
    tagline:"A Brighter Tomorrow",
    nav_home:"Home",nav_about:"About",nav_programs:"Programs",nav_gallery:"Gallery",nav_contact:"Contact",
    enroll_now:"Enroll via WhatsApp",
    kicker:"PLAY • LEARN • GROW",
    hero_title:"Bright Minds Brighter Tomorrows",
    hero_lead:"A safe and joyful place for children to learn, explore and grow through love and creativity.",
    discover_btn:"Discover Our Programs",
    about_title:"About us",
    about_body:"At DayCare, we provide a warm, nurturing and creative environment for children aged 3 to 12. Our goal is to support every child's unique journey with caring teachers, meaningful activities and a strong foundation for a brighter future.",
    learn_more:"Ask Us on WhatsApp",
    programs_title:"Our Programs",
    p1_title:"Creative Learning",p1_desc:"Art, music and imagination",
    p2_title:"Early Education",p2_desc:"Strong foundation for the future",
    p3_title:"Outdoor Activities",p3_desc:"Explore, play and grow",
    p4_title:"Life Skills",p4_desc:"Build confidence and independence",
    testi_title:"Our Daycare Rooms",r_bermain:"Playroom",r_belajar:"Study Room",r_tidur:"Nap Room",see_photo:"See activity photo",contact_title:"Contact Us",chat:"Chat on WhatsApp",
    footer_desc:"A safe and joyful place for children to learn, explore and grow.",
    quick_links:"Quick Links",
  },
  id: {
    tagline:"Masa Depan Lebih Cerah",
    nav_home:"Beranda",nav_about:"Tentang",nav_programs:"Program",nav_gallery:"Galeri",nav_contact:"Kontak",
    enroll_now:"Daftar via WhatsApp",
    kicker:"BERMAIN • BELAJAR • TUMBUH",
    hero_title:"Pikiran Ceria Masa Depan Cerah",
    hero_lead:"Ruang yang aman dan ceria bagi anak-anak untuk belajar, bereksplorasi, dan tumbuh lewat kasih sayang serta kreativitas.",
    discover_btn:"Lihat Program Kami",
    about_title:"Tentang Kami",
    about_body:"Di DayCare, kami menghadirkan suasana daycare yang hangat, suportif, dan kreatif untuk anak usia 3 hingga 12 tahun. Kami mendampingi tumbuh kembang unik setiap anak bersama guru peduli dan aktivitas bermakna.",
    learn_more:"Tanya Kami di WhatsApp",
    programs_title:"Program Kami",
    p1_title:"Pembelajaran Kreatif",p1_desc:"Seni, musik, dan imajinasi",
    p2_title:"Pendidikan Usia Dini",p2_desc:"Fondasi kuat untuk masa depan",
    p3_title:"Aktivitas Luar Ruang",p3_desc:"Jelajah, bermain, dan tumbuh",
    p4_title:"Keterampilan Hidup",p4_desc:"Membangun percaya diri dan kemandirian",
    testi_title:"Ruangan Daycare Kami",r_bermain:"Ruang Bermain",r_belajar:"Ruang Belajar",r_tidur:"Ruang Tidur",see_photo:"Lihat foto kegiatan",contact_title:"Hubungi Kami",chat:"Chat WhatsApp",
    footer_desc:"Tempat yang aman dan menyenangkan bagi anak untuk belajar, bereksplorasi, dan tumbuh.",
    quick_links:"Tautan Cepat",
  }
};

let lang = "id";
function applyLang(){
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang.toUpperCase();
  document.getElementById("footLang").textContent = lang.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const v = I18N[lang][el.dataset.i18n];
    if(v) el.textContent = v;
  });
}
document.getElementById("langToggle").addEventListener("click", ()=>{
  lang = lang === "en" ? "id" : "en"; applyLang();
});
document.getElementById("burgerBtn").addEventListener("click", ()=>{
  document.getElementById("navLinks").classList.toggle("open");
});

// Tampilkan foto; kalau file belum ada, tampilkan petunjuk
function loadPhoto(box, alt){
  const img = new Image();
  img.alt = alt;
  img.onload = ()=>box.replaceChildren(img);
  box.innerHTML = `<div><b>${box.dataset.icon}</b>Taruh foto di<br>${box.dataset.src}</div>`;
  img.src = box.dataset.src;
}
document.querySelectorAll(".photo").forEach(b=>loadPhoto(b, "Ruangan daycare"));

const FILES = {1:["kreatif","🎨"],2:["belajar","📖"],3:["luar","🌱"],4:["mandiri","🧩"]};
const modal = document.getElementById("photoModal");
let opener;
function closeModal(){ modal.classList.remove("open"); opener?.focus(); }
document.querySelectorAll(".prog-card").forEach(card=>card.addEventListener("click", ()=>{
  opener = card;
  const [file, icon] = FILES[card.dataset.p];
  const title = I18N[lang]["p"+card.dataset.p+"_title"];
  document.getElementById("modalTitle").textContent = title;
  const box = document.createElement("div");
  box.className = "photo";
  box.dataset.src = `foto/kegiatan-${file}.jpg`;
  box.dataset.icon = icon;
  document.getElementById("modalPhoto").replaceChildren(box);
  loadPhoto(box, title);
  modal.classList.add("open");
  document.getElementById("closeBtn").focus();
}));
document.getElementById("closeBtn").addEventListener("click", closeModal);
modal.addEventListener("click", e=>{ if(e.target === modal) closeModal(); });
document.addEventListener("keydown", e=>{ if(e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
applyLang();
