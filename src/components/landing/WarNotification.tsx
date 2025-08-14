import Image from "next/image";

const siegeParticipantAvatars = [
  "https://github.com/shadcn.png",
  "https://github.com/evilrabbit.png",
];

const WarNotification = ({
  className,
  title,
}: {
  className: string;
  title: string;
}) => {
  return (
    <div
      className={`${
        className || ""
      } flex items-center p-4 pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5`}
    >
      <Image
        priority
        src="/logo.svg"
        alt="Wachine Logo"
        className="h-[62px] w-[62px] rounded-xl"
        height={62}
        width={62}
        placeholder="blur"
        blurDataURL={"/logo.svg"}
      />
      <div className="flex-1">
        <h6 className="mb-1 font-semibold text-base">{title}</h6>

        <div className="flex items-center justify-between">
          <ul className="flex -m-0.5">
            {siegeParticipantAvatars.map((avatarSrc: string, index: number) => (
              <li
                key={index}
                className="flex w-6 h-6 border-2 border-n-12 rounded-full overflow-hidden"
              >
                <Image
                  priority
                  src={avatarSrc}
                  className="w-full"
                  width={20}
                  height={20}
                  alt={`Siege Participant ${index + 1}`}
                />
              </li>
            ))}
          </ul>
          <div className="body-2 text-n-13">Now</div>
        </div>
      </div>
    </div>
  );
};

export default WarNotification;
