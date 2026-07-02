import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {

  const location = useLocation();

  const menu = [

    {
    path: "/mokuiku",
    icon: "🌳",
    label: "HOME",
},

    {
      path: "/forest",
      icon: "🌲",
      label: "FOREST",
    },

    {
      path: "/gift",
      icon: "🎁",
      label: "GIFT",
    },

    {
      path: "/profile",
      icon: "👤",
      label: "MY",
    },

  ];

  return (

    <div className="fixed bottom-0 left-0 right-0 bg-white border-t">

      <div className="max-w-md mx-auto grid grid-cols-4">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`py-3 text-center

${
location.pathname===item.path
?"text-green-700 font-bold"
:"text-gray-500"
}`}
          >

            <div className="text-2xl">

              {item.icon}

            </div>

            <div className="text-xs">

              {item.label}

            </div>

          </Link>

        ))}

      </div>

    </div>

  );

}