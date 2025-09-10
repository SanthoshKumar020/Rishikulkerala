'use client';

export default function YogaScheduleCalendar() {
  const calendar = [
    ['1|ARM + CORE STRENGTHENING', '2|INVERSION', '3|ASHTANGA VINYASA', '4|HIP OPENING', '5|BACK BENDING', '6|INVERSION', '7|Day Off'],
    ['8|SIDE + FRONT SPLIT', '9|BACK BENDING', '10|ASHTANGA VINYASA', '11|FORWARD BENDING', '12|TWISTING + SIDE BENDING', '13|LEG + ARM BALANCING', '14|Day Off'],
    ['15|INVERSION', '16|HIP OPENING', '17|ASHTANGA VINYASA', '18|SIDE + FRONT SPLIT', '19|LEG + ARM BALANCING', '20|ARM + CORE STRENGTHENING', '21|Day Off'],
    ['22|ARM + CORE STRENGTHENING', '23|INVERSION', '24|ASHTANGA VINYASA', '25|HIP OPENING', '26|BACK BENDING', '27|FORWARD BENDING', '28|Day Off'],
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-20 overflow-x-auto">
      {/* Table Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Monthly Yoga Schedule</h2>
        <p className="text-sm text-gray-600 mt-2">Discover what each day holds in your training journey.</p>
      </div>

      {/* Calendar Table */}
      <table className="min-w-[700px] w-full table-fixed border-collapse text-center text-sm sm:text-base shadow-md rounded overflow-hidden">
        <thead>
          <tr>
            {days.map((day) => (
              <th
                key={day}
                className="bg-[#117335] text-white py-3 font-semibold border border-white"
              >
                {day.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {calendar.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((entry, dayIndex) => {
                const [date, activity] = entry.split('|');
                const isSunday = dayIndex === 6;

                return (
                  <td
                    key={dayIndex}
                    className={`p-4 border align-top text-gray-800 font-medium whitespace-pre-line ${
                      isSunday ? 'bg-green-100 font-semibold text-[#117335]' : ''
                    }`}
                  >
                    <div className="text-xs font-bold mb-1">{date}</div>
                    <div>{activity}</div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer Note & CTA */}
      <div className="mt-10 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center bg-gray-100 w-full lg:w-auto rounded shadow-sm px-4 py-3">
          <span className="bg-[#117335] text-white px-3 py-1 rounded-l text-sm font-bold">Note:</span>
          <span className="ml-2 text-sm text-gray-800">Schedule is subject to change depending on weather & teacher availability.</span>
        </div>

        <div className="flex gap-4">
          <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] hover:bg-[#117335] hover:text-white transition rounded">
            Book Now
          </button>
          <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] hover:bg-[#117335] hover:text-white transition rounded">
            Email Us
          </button>
        </div>
      </div>
    </section>
  );
}
