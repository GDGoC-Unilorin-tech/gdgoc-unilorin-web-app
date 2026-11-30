export class TtlCache<T> {
  private value: T | undefined;
  private expiresAt = 0;
  private inflight: Promise<T> | undefined;
  private version = 0;
  private readonly ttlMs: number;

  constructor(ttlMs: number) {
    this.ttlMs = ttlMs;
  }

  async get(load: () => Promise<T>): Promise<T> {
    if (this.value !== undefined && Date.now() < this.expiresAt) {
      return this.value;
    }
    // Concurrent callers share one load instead of each hitting Google.
    if (this.inflight) return this.inflight;

    const version = this.version;
    const promise: Promise<T> = load()
      .then((result) => {
        // Skip storing if a write invalidated the cache while we were loading.
        if (version === this.version) {
          this.value = result;
          this.expiresAt = Date.now() + this.ttlMs;
        }
        return result;
      })
      .finally(() => {
        if (this.inflight === promise) this.inflight = undefined;
      });
    this.inflight = promise;
    return promise;
  }

  invalidate(): void {
    this.version += 1;
    this.value = undefined;
    this.expiresAt = 0;
    this.inflight = undefined;
  }
}
