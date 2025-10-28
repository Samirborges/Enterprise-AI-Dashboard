import "primeicons/primeicons.css";

export default function SideBar() {
  const sideBarOptions = [
    {
      name: "menu",
      items: [
        {
          name: "dashboard",
          icon: "pi-home",
          label: "Dashboard",
        },
        { name: "settings", icon: "pi-cog", label: "Settings" },
        { name: "profile", icon: "pi-user", label: "Profile" },
        { name: "logout", icon: "pi-sign-out", label: "Logout" },
      ],
    },
    {
      name: "financial",
      items: [
        { name: "invoices", icon: "pi-money-bill", label: "Invoices" },
        { name: "billing", icon: "pi-credit-card", label: "Billing" },
        { name: "reports", icon: "pi-chart-line", label: "Reports" },
      ],
    },
  ];

  return (
    // background na cor #d8d9f1
    <div className="bg-white w-[15rem] min-h-screen p-4 rounded-xl">
      <h2 className="font-bold mb-5">Interprise Name</h2>
      <nav>
        {sideBarOptions.map((section, index) => (
          <div key={index} className="mb-6">
            <p className="uppercase font-thin text-xs">{section.name}</p>
            <ul>
              {section.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center p-2 my-2 rounded hover:bg-[#4553f4] cursor-pointer hover:text-white "
                >
                  <i className={`pi ${item.icon} mr-3`}></i>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
