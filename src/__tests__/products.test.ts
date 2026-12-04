import { describe, it, expect } from 'vitest';
import { products, getProduct, getRelatedProducts } from '@/data/products';
import type { Product } from '@/data/types';

describe('products', () => {
  describe('getProduct', () => {
    it('devuelve undefined para slug inexistente', () => {
      const result = getProduct('does-not-exist');
      expect(result).toBeUndefined();
    });

    it('devuelve undefined para entrada vacía', () => {
      expect(getProduct('')).toBeUndefined();
      expect(getProduct(null as unknown as string)).toBeUndefined();
    });

    it('devuelve un producto por slug válido', () => {
      const anySlug = products[0]?.slug;
      if (!anySlug) throw new Error('No hay productos para testear');
      const result = getProduct(anySlug);
      expect(result).toBeDefined();
      expect(result!.slug).toBe(anySlug);
    });
  });

  describe('getRelatedProducts', () => {
    it('devuelve lista vacía para slug inexistente', () => {
      const result = getRelatedProducts('does-not-exist', 4);
      expect(result).toHaveLength(0);
    });

    it('evita incluir el propio producto en los relacionados', () => {
      const seed = products[0];
      if (!seed) throw new Error('No hay productos para testear');
      const related = getRelatedProducts(seed.slug, 8);
      expect(related).not.toContainEqual(expect.objectContaining({ slug: seed.slug }));
    });

    it('respeta el límite de cantidad', () => {
      const seed = products[0];
      if (!seed) throw new Error('No hay productos para testear');
      const related = getRelatedProducts(seed.slug, 1);
      expect(related).toHaveLength(Math.min(related.length, 1));
    });

    it('respeta límite cero devolviendo vacío', () => {
      const seed = products[0];
      if (!seed) throw new Error('No hay productos para testear');
      const related = getRelatedProducts(seed.slug, 0);
      expect(related).toHaveLength(0);
    });
  });

  describe('catálogo de productos', () => {
    it('tiene productos en el array products', () => {
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
    });

    it('cada producto tiene slug y family', () => {
      expect(products.every((p: Product) => typeof p.slug === 'string' && p.slug.length > 0)).toBe(true);
      expect(products.every((p: Product) => typeof p.family === 'string')).toBe(true);
    });

    it('cada producto tiene al menos un proceso (origin.process)', () => {
      products.forEach((p: Product) => {
        expect(typeof p.origin.process === 'string').toBe(true);
        expect(p.origin.process.length > 0).toBe(true);
      });
    });

    it('cada producto tiene region en origin.region', () => {
      products.forEach((p: Product) => {
        expect(typeof p.origin.region === 'string').toBe(true);
        expect(p.origin.region.length > 0).toBe(true);
      });
    });

    it('los slugs son únicos (13 productos sin duplicados)', () => {
      const slugs = products.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(13);
      expect(new Set(slugs).size).toBe(slugs.length);
    });
  });

  describe('familia café molido', () => {
    const molido = products.filter((p: Product) => p.family === 'molido');
    it('hay exactamente 2 productos de familia molido', () => {
      expect(molido.length).toBe(2);
    });

    it('todos los productos molido tienen family === "molido"', () => {
      molido.forEach((p: Product) => {
        expect(p.family).toBe('molido');
      });
    });

    it('cada producto molido tiene slug y region en origin.region', () => {
      molido.forEach((p: Product) => {
        expect(typeof p.slug).toBe('string');
        expect(typeof p.origin.region === 'string').toBe(true);
        expect(p.origin.region.length).toBeGreaterThan(0);
      });
    });
  });
});
