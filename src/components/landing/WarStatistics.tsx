interface WarStat {
  id: number;
  title: string;
  value: string;
}

const warStatistics: WarStat[] = [
  {
    id: 1,
    title: "Lives Lost in WWI",
    value: "17M+",
  },
  {
    id: 2,
    title: "Lives Lost in WWII",
    value: "75M+",
  },
  {
    id: 3,
    title: "Hackers joined in Siege",
    value: "200+",
  },
];

const WarStatistics = () => (
  <section
    className={`flex flex-col md:flex-row justify-center items-start md:items-center sm:mb-20 mb-6 bg-white rounded-md`}
  >
    {warStatistics.map((warStat: WarStat) => (
      <div
        key={warStat.id}
        className={`flex-1 flex justify-start items-center flex-row m-3`}
      >
        <h4 className="font-poppins font-semibold xs:text-[40.89px] text-[30.89px] xs:leading-[53.16px] leading-[43.16px] text-black dark:text-white">
          {warStat.value}
        </h4>
        <p className="font-poppins font-normal xs:text-[20.45px] text-[15.45px] xs:leading-[26.58px] leading-[21.58px] bg-gradient-to-r from-[#60d3ea] via-blue-400 to-blue-600 bg-clip-text text-transparent uppercase ml-3">
          {warStat.title}
        </p>
      </div>
    ))}
  </section>
);

export default WarStatistics;
