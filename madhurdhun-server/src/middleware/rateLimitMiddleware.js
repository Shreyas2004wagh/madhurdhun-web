const requestBuckets = new Map();

const pruneExpiredBuckets = (now) => {
  for (const [key, bucket] of requestBuckets.entries()) {
    if (bucket.resetAt <= now) {
      requestBuckets.delete(key);
    }
  }
};

export const createRateLimit = ({ windowMs, max, message, keyGenerator }) => {
  return (req, res, next) => {
    const now = Date.now();
    pruneExpiredBuckets(now);

    const key = keyGenerator(req);
    const currentBucket = requestBuckets.get(key);

    if (!currentBucket || currentBucket.resetAt <= now) {
      requestBuckets.set(key, {
        count: 1,
        resetAt: now + windowMs,
      });
      return next();
    }

    if (currentBucket.count >= max) {
      const retryAfterSeconds = Math.ceil((currentBucket.resetAt - now) / 1000);
      res.set('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        success: false,
        message,
      });
    }

    currentBucket.count += 1;
    return next();
  };
};
