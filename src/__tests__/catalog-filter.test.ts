import { describe, it, expect } from 'vitest';
import type { ProductFamily } from '@/data/types';
import { buildFilterOptions, regionTokens, countActiveFilters, sortCatalog, createDefaultFilters, filterCatalog } from '@/components/commerce/catalog-filter';
import type { CatalogFilters, FilterOptions } from '@/components/commerce/catalog-filter';
import { featuredSlugs, products } from '@/data/products';

describe('catalog-filter', () => {
  describe('buildFilterOptions', () => {
    it('devuelve opciones de región a partir de los productos reales', () => {
      const options = buildFilterOptions(products);
      expect(Array.isArray(options.regions)).toBe(true);
      expect(options.regions.length).toBeGreaterThan(0);
    });

    it('devuelve opciones de tueste a partir de los productos reales', () => {
      const options = buildFilterOptions(products);
      expect(Array.isArray(options.roasts)).toBe(true);
      expect(options.roasts.length).toBeGreaterThan(0);
    });
  });

  describe('regionTokens', () => {
    it('devuelve la región original como primer elemento', () => {
      expect(regionTokens('Colombia')).toEqual(['Colombia']);
      expect(regionTokens('Sur del Ecuador')).toEqual(['Sur del Ecuador']);
    });
  });

  describe('filterCatalog', () => {
    const catalog = products;

    it('devuelve todos los productos sin filtros activos ni búsqueda', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      expect(result).toHaveLength(catalog.length);
    });

    it('filtra por familia (familia="molido")', () => {
      const customFilters: CatalogFilters = {
        families: ['molido'],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      const molidoCount = catalog.filter((p) => p.family === 'molido').length;
      expect(result).toHaveLength(molidoCount);
      expect(result.every((p) => p.family === 'molido')).toBe(true);
    });

    it('filtra por región (región="Colombia")', () => {
      // No product has Colombia as the sole origin region (all have specific departments)
      const customFilters: CatalogFilters = {
        families: [],
        regions: ['Colombia'],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      expect(result).toHaveLength(0);
      expect(result).toEqual([]);
    });

    it('filtra por proceso (proceso="Lavado")', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: ['Lavado'],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      const lavadoCount = catalog.filter((p) => p.origin.process.includes('Lavado')).length;
      expect(result).toHaveLength(lavadoCount);
    });

    it('filtra por tueste (roast="Media")', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: ['Media'],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      const mediaCount = catalog.filter((p) => p.roast === 'Media').length;
      expect(result).toHaveLength(mediaCount);
      expect(result.every((p) => p.roast === 'Media')).toBe(true);
    });

    it('filtra por nota (nota="Chocolate")', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: ['Chocolate'],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      const chocolateCount = catalog.filter((p) => p.notes.includes('Chocolate')).length;
      expect(result).toHaveLength(chocolateCount);
      expect(result.every((p) => p.notes.includes('Chocolate'))).toBe(true);
    });

    it('filtra por búsqueda libre (q="choco")', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, 'choco');
      expect(result.length).toBeGreaterThan(0);
    });

    it('aplica varios filtros (familia + región + tueste)', () => {
      // No product has Colombia as the sole origin region
      const customFilters: CatalogFilters = {
        families: ['molido'],
        regions: ['Colombia'],
        processes: [],
        roasts: ['Media'],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      // Colombia is not a region token in any product, so the filter should exclude all
      expect(result).toHaveLength(0);
      expect(result).toEqual([]);
    });

    it('devuelve vacío cuando no hay coincidencias', () => {
      const customFilters: CatalogFilters = {
        families: ['nonexistent' as ProductFamily],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, '');
      expect(result).toHaveLength(0);
      expect(result).toEqual([]);
    });

    it('devuelve vacío cuando la búsqueda libre no coincide', () => {
      const customFilters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const result = filterCatalog(catalog, customFilters, 'xyz-no-match');
      expect(result.length).toBe(0);
    });
  });

  describe('countActiveFilters', () => {
    it('devuelve 0 con filtros vacíos', () => {
      const filters: CatalogFilters = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const options: FilterOptions = {
        intensity: { min: 1, max: 10 },
        price: { min: 0, max: 200000, step: 1000 },
        total: 0,
        inStock: 0,
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
      };
      const count = countActiveFilters(filters, options);
      expect(count).toBe(0);
    });

    it('cuenta un filtro de familia activo', () => {
      const filters: CatalogFilters = {
        families: ['molido'],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const options: FilterOptions = {
        intensity: { min: 1, max: 10 },
        price: { min: 0, max: 200000, step: 1000 },
        total: 1,
        inStock: 1,
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
      };
      const count = countActiveFilters(filters, options);
      expect(count).toBe(1);
    });

    it('cuenta familia + región activas', () => {
      const filters: CatalogFilters = {
        families: ['molido'],
        regions: ['Colombia'],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        maxIntensity: 10,
        maxPrice: 200000,
        inStockOnly: false,
      };
      const options: FilterOptions = {
        intensity: { min: 1, max: 10 },
        price: { min: 0, max: 200000, step: 1000 },
        total: 1,
        inStock: 1,
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
      };
      const count = countActiveFilters(filters, options);
      expect(count).toBe(2);
    });
  });

  describe('sortCatalog', () => {
    const list = products.slice(0, 4);
    it('ordena por score descendente (score)', () => {
      const result = sortCatalog(list, 'score');
      const scores = result.map((p) => p.score);
      const isDescending = scores.every((s, i) => i === 0 || scores[i - 1] >= s);
      expect(isDescending).toBe(true);
    });

    it('ordena por precio ascendente (price-asc)', () => {
      const result = sortCatalog(list, 'price-asc');
      const prices = result.map((p) => p.weights[0].price);
      const isAscending = prices.every((price, i) => i === 0 || prices[i - 1] <= price);
      expect(isAscending).toBe(true);
    });

    it('ordena por precio descendente (price-desc)', () => {
      const result = sortCatalog(list, 'price-desc');
      const prices = result.map((p) => p.weights[0].price);
      const isDescending = prices.every((price, i) => i === 0 || prices[i - 1] >= price);
      expect(isDescending).toBe(true);
    });

    it('ordena por featured (featured) poniendo primero los destacados en su orden', () => {
      const expectedPrefix = featuredSlugs.filter((slug) => list.some((p) => p.slug === slug));
      const result = sortCatalog(list, 'featured');

      expect(result.slice(0, expectedPrefix.length).map((p) => p.slug)).toEqual(expectedPrefix);
      expect(result).toHaveLength(list.length);

      const tail = list.filter((p) => !expectedPrefix.includes(p.slug));
      expect(result.slice(expectedPrefix.length)).toEqual(tail);
    });
  });

  describe('createDefaultFilters', () => {
    it('devuelve filtros vacíos excepto los max iguales a los del catálogo', () => {
      const options: FilterOptions = {
        families: [],
        regions: [],
        processes: [],
        roasts: [],
        notes: [],
        certifications: [],
        intensity: { min: 1, max: 10 },
        price: { min: 0, max: 200000, step: 1000 },
        total: 0,
        inStock: 0,
      };
      const defaults = createDefaultFilters(options);
      expect(defaults.families).toHaveLength(0);
      expect(defaults.regions).toHaveLength(0);
      expect(defaults.processes).toHaveLength(0);
      expect(defaults.roasts).toHaveLength(0);
      expect(defaults.notes).toHaveLength(0);
      expect(defaults.certifications).toHaveLength(0);
      expect(defaults.maxIntensity).toBe(10);
      expect(defaults.maxPrice).toBe(200000);
      expect(defaults.inStockOnly).toBeFalsy();
    });
  });
});
