export function generate10kCatalogue(count = 10000) {
  const n = typeof count === 'number' && count > 0 ? Math.min(Math.floor(count), 50000) : 0;
  const cats = ['Electronics', 'Apparel', 'Home', 'Fitness', 'Audio'];
  const list = new Array(n);
  for (let i = 0; i < n; i++) {
    list[i] = {
      id: `SKU-${10000 + i}`,
      name: `Studio Item #${i + 1}`,
      category: cats[i % cats.length],
      price: Number((19.99 + (i % 90) * 1.15).toFixed(2))
    };
  }
  return list;
}

export function validateToast(message, maxLen = 120) {
  if (typeof message !== 'string') return { valid: false, text: '', error: 'Toast must be a string.' };
  const trimmed = message.trim();
  if (!trimmed) return { valid: false, text: '', error: 'Toast cannot be empty.' };
  if (trimmed.length > maxLen) return { valid: false, text: '', error: `Toast exceeds ${maxLen} characters.` };
  return { valid: true, text: trimmed };
}
