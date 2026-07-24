function InfoCard({ title, value }) {
  return (
    <div className="mt-8 rounded-3xl border border-green-100 bg-white p-8 shadow-sm">

      <h3 className="text-xl font-semibold text-[#052E16]">
        {title}
      </h3>

      <p className="mt-4 text-gray-600 leading-8 break-words">
        {value || "Not Found"}
      </p>

    </div>
  );
}

export default InfoCard;