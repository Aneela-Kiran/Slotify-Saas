"use client"
import Image from "next/image";

// interface for props
interface PreviewCardProps {
  selectedPlatforms: string[];
  postContent: string;
  scheduledDate?:string;
  scheduledTime?:string;
}

const PreviewCard: React.FC<PreviewCardProps> = ({
  selectedPlatforms,
  postContent,
  scheduledDate,
  scheduledTime
}) => {

const shortContent = postContent.length >100?postContent.slice(0,60) + "...":postContent ;

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full mt-5">
      <h2 className="text-lg font-semibold">Preview</h2>

      {selectedPlatforms.length === 0 ? (
        <p className="text-gray-500 text-sm">No platforms selected</p>
      ) : (
        <div className=" space-y-4">

              <div className="flex gap-3 items-center">
                {selectedPlatforms.map((platform) => (
                  <Image
                    key={platform}
                    src={`/logos/${platform}.png`}
                    alt={platform}
                    width={22}
                    height={22}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-700">
                {shortContent || "Your post content will appear here..."}
              </p>

              {scheduledDate && scheduledTime &&(
                <span className="text-xs text-gray-500 mt-1">
                    scheduled for {scheduledDate} , {scheduledTime}
                </span>
              )}
        </div>
        
      )}
    </div>
  );
};

export default PreviewCard;
