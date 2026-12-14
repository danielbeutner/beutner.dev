module.exports = {
  ci: {
    collect: {
      staticDistDir: './.cloudflare/output/v1/workers/default/assets',
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 1 }],
        'categories:accessibility': ['error', { minScore: 1 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
