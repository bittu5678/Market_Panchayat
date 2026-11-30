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
  
  const text = `🙏 नमस्ते धनंजय जी (Market Panchayat),

मैंने आपकी ईबुक के लिए UPI से पेमेंट कर दिया है:
━━━━━━━━━━━━━━━━━━━━
📚 ईबुक: *${details.itemName}* ${details.itemHindiTitle ? `(${details.itemHindiTitle})` : ""}
💰 भुगतान राशि: *₹${details.price}*
💳 भुगतान माध्यम: *UPI (${STORE_CONFIG.payment.upiId})*
${details.customerName ? `👤 नाम: ${details.customerName}\n` : ""}${details.transactionId ? `🔢 UTR / Txn No: ${details.transactionId}\n` : ""}━━━━━━━━━━━━━━━━━━━━
📸 मैं इस मैसेज के साथ पेमेंट का स्क्रीनशॉट भेज रहा/रही हूँ।

कृपया पेमेंट वेरीफाई करके मुझे PDF ईबुक WhatsApp पर भेज दीजिए। धन्यवाद!`;

  const encodedMessage = encodeURIComponent(text);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function generateWhatsAppInquiryUrl(query: string = "Hi, I have a question regarding Market Panchayat trading eBooks"): string {
  const phone = STORE_CONFIG.whatsapp.phoneNumber.replace(/[^0-9]/g, "");
  const text = `🙏 नमस्ते, मैं Market Panchayat ट्रेडिंग ईबुक्स के बारे में जानकारी चाहता/चाहती हूँ:\n\n${query}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
