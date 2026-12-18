/* ============================================================
   EDIT THIS FILE to add photos, people and payment details.
   Upload the photo files into the folders shown, then list them here.
   ============================================================ */
window.DHRITI = {

  // WhatsApp number (country code + number, no + or spaces). Enquiry form sends here.
  whatsapp: "919160975384",

  // OPTIONAL: free key from web3forms.com to also receive each enquiry by email.
  // Leave empty to use WhatsApp only.
  emailKey: "691ffbbe-e6da-4db1-8646-ce9f61b7da0a",

  // Prominent personalities. Put photos in assets/people/
  // Example:
  //   { photo: "assets/people/dr-sharma.jpg", name: "Dr. A. Sharma", role: "Naturopath" },
  people: [
  ],

  // Gallery photos. Put photos in assets/gallery/
  // Example:
  //   { src: "assets/gallery/yoga-morning.jpg", caption: "Morning yoga session" },
  gallery: [
  ],

  // Payment (optional). Save your QR image as assets/payment-qr.png
  // The payment section is hidden automatically until a QR image or UPI ID is present.
  payment: {
    qr: "assets/payment-qr.png",
    upiId: "mjvijay2110@oksbi",
    payeeName: "Vijay Kumar Jaiswal"
  }
};
