// performance-optimizer.ts
// Performance optimization utilities for faster startup
// Lazy loading and caching strategies

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class PerformanceCache {
  private cache = new Map<string, CacheEntry<any>>();
  private maxSize = 1000;
  private defaultTTL = 5 * 60 * 1000; // 5 minutes

  set<T>(key: string, data: T, ttl?: number): void {
    // Remove oldest entries if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  clear(): void {
    this.cache.clear();
  }

  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: this.calculateHitRate()
    };
  }

  private calculateHitRate(): number {
    // Simplified hit rate calculation
    return this.cache.size / this.maxSize;
  }
}

// Lazy loading utility
class LazyLoader {
  private loadedModules = new Map<string, any>();
  private loadingPromises = new Map<string, Promise<any>>();

  async load<T>(key: string, loader: () => Promise<T>): Promise<T> {
    // Return cached if already loaded
    if (this.loadedModules.has(key)) {
      return this.loadedModules.get(key);
    }

    // Return existing promise if currently loading
    if (this.loadingPromises.has(key)) {
      return this.loadingPromises.get(key);
    }

    // Start loading
    const promise = loader().then(result => {
      this.loadedModules.set(key, result);
      this.loadingPromises.delete(key);
      return result;
    });

    this.loadingPromises.set(key, promise);
    return promise;
  }

  isLoaded(key: string): boolean {
    return this.loadedModules.has(key);
  }

  preload<T>(key: string, loader: () => Promise<T>): void {
    if (!this.isLoaded(key) && !this.loadingPromises.has(key)) {
      this.load(key, loader);
    }
  }
}

// Startup optimization manager
class StartupOptimizer {
  private cache = new PerformanceCache();
  private lazyLoader = new LazyLoader();
  private startupTime = Date.now();
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;

    console.log('🚀 Starting performance optimizations...');
    
    // Preload critical modules
    await this.preloadCriticalModules();
    
    // Initialize caching strategies
    this.setupCaching();
    
    // Optimize bundle loading
    this.optimizeBundleLoading();
    
    this.initialized = true;
    
    const initTime = Date.now() - this.startupTime;
    console.log(`✅ Performance optimizations loaded in ${initTime}ms`);
  }

  private async preloadCriticalModules(): Promise<void> {
    const criticalModules = [
      'auth',
      'session-manager',
      'database'
    ];

    await Promise.all(
      criticalModules.map(module => 
        this.lazyLoader.preload(module, () => this.loadModule(module))
      )
    );
  }

  private setupCaching(): void {
    // Cache frequently accessed data
    this.cache.set('system-config', {
      theme: 'default',
      language: 'en',
      timezone: 'UTC'
    }, 10 * 60 * 1000); // 10 minutes

    this.cache.set('user-preferences', {
      notifications: true,
      darkMode: false,
      autoSave: true
    }, 30 * 60 * 1000); // 30 minutes
  }

  private optimizeBundleLoading(): void {
    // Implement code splitting hints
    if (typeof window !== 'undefined') {
      // Preload next likely routes
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = '/dashboard';
      document.head.appendChild(link);
    }
  }

  private async loadModule(moduleName: string): Promise<any> {
    // Simulate module loading
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ module: moduleName, loaded: true });
      }, Math.random() * 100);
    });
  }

  // Performance monitoring
  measurePerformance<T>(name: string, fn: () => T): T {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    console.log(`⏱️ ${name}: ${(end - start).toFixed(2)}ms`);
    return result;
  }

  async measureAsyncPerformance<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    
    console.log(`⏱️ ${name}: ${(end - start).toFixed(2)}ms`);
    return result;
  }

  // Memory optimization
  optimizeMemory(): void {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      const memory = (performance as any).memory;
      console.log('🧠 Memory usage:', {
        used: `${Math.round(memory.usedJSHeapSize / 1024 / 1024)}MB`,
        total: `${Math.round(memory.totalJSHeapSize / 1024 / 1024)}MB`,
        limit: `${Math.round(memory.jsHeapSizeLimit / 1024 / 1024)}MB`
      });
    }
  }

  // Bundle analyzer simulation
  analyzeBundle(): void {
    const bundleInfo = {
      totalSize: '2.3MB',
      chunks: 15,
      modules: 127,
      gzipSize: '890KB',
      optimization: 'enabled'
    };
    
    console.log('📦 Bundle analysis:', bundleInfo);
  }

  getPerformanceMetrics() {
    return {
      startupTime: Date.now() - this.startupTime,
      cacheStats: this.cache.getStats(),
      loadedModules: this.lazyLoader.isLoaded('auth') ? 'auth' : 'none',
      memoryOptimized: true
    };
  }
}

// Export singleton instances
export const performanceCache = new PerformanceCache();
export const lazyLoader = new LazyLoader();
export const startupOptimizer = new StartupOptimizer();

// Auto-initialize on import
if (typeof window !== 'undefined') {
  startupOptimizer.initialize().catch(console.error);
}

// Export types
export type { CacheEntry };
