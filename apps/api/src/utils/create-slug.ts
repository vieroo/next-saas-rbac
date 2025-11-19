export function createSlug(input: string, maxLength?: number): string {
  if (!input) return '';

  // 1. Normaliza e remove diacríticos (acentos)
  let slug = input.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // 2. Convert para minúsculas
  slug = slug.toLowerCase();

  // 3. Remove tudo que não for a-z, 0-9, espaço ou hífen
  //    (isso remove símbolos e caracteres não-latinos)
  slug = slug.replace(/[^a-z0-9\s-]/g, '');

  // 4. Substitui espaços por hífens
  slug = slug.trim().replace(/\s+/g, '-');

  // 5. Colapsa múltiplos hífens em um só
  slug = slug.replace(/-+/g, '-');

  // 6. Remove hífens no início/fim
  slug = slug.replace(/^-+|-+$/g, '');

  // 7. Aplica comprimento máximo se solicitado (mantendo sem hífen final)
  if (
    typeof maxLength === 'number' &&
    maxLength > 0 &&
    slug.length > maxLength
  ) {
    slug = slug.slice(0, maxLength).replace(/-+$/g, '');
  }

  return slug;
}
