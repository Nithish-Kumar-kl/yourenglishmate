
import { BUSINESS_CONFIG } from '../utils/constants';

export const redirectToWhatsApp = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodedMessage}`;
  window.open(url, '_blank');
};
