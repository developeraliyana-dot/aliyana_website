export const HOTEL = {
  name: "Aliyana Hotel & Resort",
  shortName: "Aliyana",
  taglineId: "Sebuah ketenangan di kaki Sindoro",
  taglineEn: "Tranquility at the foot of Sindoro",
  starRating: 4,
  address: {
    street: "Jl. KH Agus Salim No.7",
    village: "Gendongan, Temanggung I",
    district: "Kec. Temanggung",
    city: "Kabupaten Temanggung",
    province: "Jawa Tengah",
    postalCode: "56212",
    country: "Indonesia",
    full: "Jl. KH Agus Salim No.7, Gendongan, Temanggung I, Kec. Temanggung, Kabupaten Temanggung, Jawa Tengah 56212",
  },
  phone: "+62 293 491543",
  phoneRaw: "+62293491543",
  whatsapp: "+62 856-4128-5030",
  whatsappRaw: "6285641285030",
  emailGeneral: "info@aliyanahotelresort.com",
  emailReservation: "reservation@aliyanahotelresort.com",
  emailSales: "sales@aliyanahotelresort.com",
  website: "https://aliyanahotelresort.com",
  instagram: "@aliyanahotelresort",
  instagramUrl: "https://instagram.com/aliyanahotelresort",
  facebook: "Aliyana Hotel & Resort",
  facebookUrl: "https://facebook.com/aliyanahotelresort",
  geo: { lat: -7.3131721, lng: 110.1780272 },
  ops: {
    checkIn: "14:00",
    checkOut: "12:00",
    breakfast: "06:00 - 10:00",
    frontDesk: "24 jam",
  },
  policiesId: [
    "Tidak diperbolehkan membawa hewan peliharaan",
    "Tidak ada kamar merokok",
    "Tidak diperbolehkan minuman beralkohol",
  ],
  policiesEn: [
    "No pets allowed",
    "Non-smoking property",
    "No alcohol",
  ],
  distances: [
    { name: "Pikatan Water Park", value: "3,2 km" },
    { name: "Terminal Temanggung", value: "3,0 km" },
    { name: "Candi Selogriyo", value: "45 menit berkendara" },
    { name: "Situs Liyangan", value: "21,6 km" },
    { name: "Bandara Ahmad Yani Semarang", value: "91 km · ~1 jam 52 menit" },
  ],
  rating: { score: 4.4, reviewCount: 2010, source: "Google" },
};

const RESERVATION_WHATSAPP_TEXT =
  "Halo Aliyana, saya ingin melakukan reservasi.\n_Message from website aliyana_";

export const RESERVATION_WHATSAPP_URL = `https://wa.me/${HOTEL.whatsappRaw}?text=${encodeURIComponent(
  RESERVATION_WHATSAPP_TEXT,
)}`;
