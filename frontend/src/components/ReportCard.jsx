function ReportCard({ title, value }) {
  return (
    <div className="bg-white rounded-3xl border border-green-100 shadow-sm hover:shadow-xl transition p-7">

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold text-[#052E16]">
        {value}
      </h2>

    </div>
  );
}

export default ReportCard;