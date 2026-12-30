export const whatsAppLink = (site, text) => `https://wa.me/${site.phoneRaw}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const whatsAppShare = text => `https://wa.me/?text=${encodeURIComponent(text)}`;
