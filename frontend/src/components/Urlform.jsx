function UrlForm({ url, setUrl, handleAnalyze, loading }) {
  return (
    <div className="mt-10 flex gap-3">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com"
        className="flex-1 rounded-xl border border-gray-300 p-4"
      />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className={`rounded-xl px-8 py-4 font-semibold text-white transition-all duration-300 ${
          loading
            ? "cursor-not-allowed bg-green-400"
            : "bg-green-700 hover:bg-green-800"
        }`}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
}

export default UrlForm;