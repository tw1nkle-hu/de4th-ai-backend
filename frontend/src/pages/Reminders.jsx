import {
  FaBell,
  FaPlus
} from "react-icons/fa";

export default function Reminders() {

  const reminders = [
    {
      title: "Drink Water",
      time: "09:00 PM"
    },
    {
      title: "Project Update",
      time: "10:00 PM"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      <div className="p-8 border-b border-cyan-500/20 flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold">
            Reminders
          </h1>

          <p className="text-zinc-400">
            Jarvis Reminder Center
          </p>

        </div>

        <button
          className="bg-cyan-500 text-black p-4 rounded-xl"
        >
          <FaPlus />
        </button>

      </div>

      <div className="p-8 space-y-5">

        {reminders.map((item, index) => (

          <div
            key={index}
            className="bg-zinc-900 border border-cyan-500/20 rounded-2xl p-5 flex justify-between"
          >

            <div className="flex gap-4 items-center">

              <FaBell className="text-cyan-400" />

              <div>

                <h2 className="font-bold">
                  {item.title}
                </h2>

                <p className="text-zinc-400">
                  {item.time}
                </p>

              </div>

            </div>

            <button
              className="text-red-400"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}