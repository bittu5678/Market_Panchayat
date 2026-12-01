import { STORE_CONFIG } from "../config/storeConfig";

export interface OrderDetails {
  itemName: string;
  itemHindiTitle?: string;
  price: number;
  customerName?: string;
  transactionId?: string;
  selectedBookId?: string;
}

export function generateWhatsAppOrderUrl(details: OrderDetails): string {
  const phone = STORE_CONFIG.whatsapp.phoneNumber.replace(/[^0-9]/g, "");
  
  const text = `🙏 नमस्ते Market Panchayat Team,

मैंने आपकी Trading eBook के लिए UPI से Payment कर दिया है:
━━━━━━━━━━━━━━━━━━━━
📚 Book: *${details.itemName}* ${details.itemHindiTitle ? `(${details.itemHindiTitle})` : ""}
💰 Payment Amount: *₹${details.price}*
💳 Payment Method: *UPI (${STORE_CONFIG.payment.upiId})*
${details.customerName ? `👤 Name: ${details.customerName}\n` : ""}${details.transactionId ? `🔢 UTR / Ref No: ${details.transactionId}\n` : ""}━━━━━━━━━━━━━━━━━━━━
📸 मैं इस message के साथ Payment का screenshot भेज रहा/रही हूँ।

कृपया Payment verify करके मुझे PDF eBook WhatsApp पर भेज दीजिए। Thank you!`;

  const encodedMessage = encodeURIComponent(text);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function generateWhatsAppInquiryUrl(query: string = "Hello, मुझे Market Panchayat Trading Books के बारे में जानकारी चाहिए।"): string {
  const phone = STORE_CONFIG.whatsapp.phoneNumber.replace(/[^0-9]/g, "");
  const text = `🙏 नमस्ते Market Panchayat Team, मुझे Trading Books / Order के बारे में एक question पूछना है:\n\n${query}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
