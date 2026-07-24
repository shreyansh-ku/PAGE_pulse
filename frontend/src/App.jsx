import { useState } from "react";
import { analyzeWebsite } from "./services/api";

import Hero from "./components/Hero";
import UrlForm from "./components/Urlform";
import ReportCard from "./components/ReportCard";
import InfoCard from "./components/InfoCard";
import LoadingSpinner from "./components/LoadingSkeleton";
import ErrorAlert from "./components/ErrorAlert";

function App() {
  const [url, setUrl] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);

    try {
      const res = await analyzeWebsite(url);
      setReport(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FCF8]">
      <div className="max-w-6xl mx-auto px-6 py-16">

        <Hero />

        <UrlForm
          url={url}
          setUrl={setUrl}
          handleAnalyze={handleAnalyze}
          loading={loading}
        />

        {loading && <LoadingSpinner />}

        {error && <ErrorAlert message={error} />}

        {!loading && !report && !error && (
          <p className="text-center text-gray-400 mt-16">
            Enter a website URL and click Analyze.
          </p>
        )}

        {report && (
          <>
            <div className="grid gap-6 mt-14 sm:grid-cols-2 lg:grid-cols-3">

              <ReportCard
                title="HTTP Status"
                value={report.status}
              />

              <ReportCard
                title="Response Time"
                value={`${report.responseTime} ms`}
              />

              <ReportCard
                title="H1 Count"
                value={report.h1Count}
              />

              <ReportCard
                title="Missing Alt Images"
                value={report.missingAltImages}
              />

              <ReportCard
                title="Word Count"
                value={report.wordCount}
              />

            </div>

            <InfoCard
              title="Page Title"
              value={report.title}
            />

            <InfoCard
              title="Meta Description"
              value={report.metaDescription}
            />
          </>
        )}

        <footer className="mt-20 text-center text-gray-500 text-sm">
          Built for
          <span className="text-green-700 font-semibold">
            {" "}Digital Heroes Training Task
          </span>
        </footer>

      </div>
    </div>
  );
}

export default App;