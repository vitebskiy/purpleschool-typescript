class Map {
  buckets: any[];

  constructor() {
    this.buckets = [];
  }

  private hash(key: string): number {
    let sum = 0;

    for (let i = 0; i < key.length; i++) {
      sum += key.charCodeAt(i);
    }

    return sum % 10;
  }

  set(key: string, value: number): void {
    const index = this.hash(key);

    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value;
        return;
      }
    }

    bucket.push({ key: key, value: value });
  }

  get(key: string): number | undefined {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) {
      return undefined;
    }

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        return bucket[i].value;
      }
    }

    return undefined;
  }

  delete(key: string): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) {
      return;
    }

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return;
      }
    }
  }

  clear(): void {
    this.buckets = [];
  }
}

const weatherMap = new Map();

weatherMap.set('London', 20);
weatherMap.set('Berlin', 25);

console.log(weatherMap.get('London')); // 20
console.log(weatherMap.get('Berlin')); // 25

weatherMap.delete('Berlin');
console.log(weatherMap.get('Berlin')); // undefined

weatherMap.clear();
console.log(weatherMap.get('London')); // undefined
