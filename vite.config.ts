export default {
  base: '/interactive-differential-equations/',
  resolve: { preserveSymlinks: true },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'katex', test: /node_modules[\\/]katex[\\/]/ }],
        },
      },
    },
  },
}
