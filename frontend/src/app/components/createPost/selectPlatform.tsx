"use client";
import Image from "next/image";

interface SelectPlatformsProps {
  selectedPlatforms: string[];
  setSelectedPlatforms: React.Dispatch<React.SetStateAction<string[]>>;
}

const SelectPlatforms:React.FC<SelectPlatformsProps> = ({ selectedPlatforms, setSelectedPlatforms }) => {
  const platforms = [
    { name: "instagram", icon: "/assets/instagram.png" },
    { name: "facebook", icon: "/assets/facebook.png" },
    { name: "linkedin", icon: "/assets/linkedin.png" },
    { name: "twitter", icon: "/assets/twitter.png" },
  ];

  const togglePlatform = (platform:string) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platform));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full">
      <h2 className="text-lg font-semibold">Select Platforms</h2>

      <div className="grid grid-cols-2 gap-3">
        {platforms.map((platform) => (
          <button
            key={platform.name}
            onClick={() => togglePlatform(platform.name)}
            className={`flex items-center gap-2 p-3 rounded-lg border transition ${
              selectedPlatforms.includes(platform.name)
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-white"
            }`}
          >
            <Image
              src={platform.icon}
              alt={platform.name}
              width={25}
              height={20}
            />
            <span className="capitalize">{platform.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SelectPlatforms;
