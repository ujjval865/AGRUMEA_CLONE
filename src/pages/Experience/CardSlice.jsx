const CardSlice = ({ experience }) => {
    return (
      <article
        className="
          experience-card
          relative mb-6 w-full overflow-hidden rounded-[22px]
          bg-white p-4 shadow-[0_14px_35px_rgba(80,35,0,0.16)]
          md:absolute md:inset-0 md:mb-0 md:h-full
          md:p-6 lg:p-8
          will-change-transform
        "
        style={{ zIndex: experience.id }}
      >
        <div className="grid h-full grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.3fr] lg:gap-8">
          <div className="h-[260px] overflow-hidden rounded-[16px] sm:h-[330px] lg:h-full">
            <img
              src={experience.image}
              alt={experience.title}
              className="h-full w-full object-cover object-center"
            />
          </div>
  
          <div className="flex min-h-0 flex-col justify-between text-[#762530]">
            <h2 className="font-['IvyMode'] text-7xl leading-none text-[#E94E1B] md:text-8xl lg:text-[clamp(90px,7vw,135px)]">
              {experience.number}.
            </h2>
  
            <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto] md:items-start lg:my-4 lg:gap-7">
              <h3 className="max-w-[510px] font-['IvyMode'] text-2xl leading-[1.1] text-[#E94E1B] md:text-3xl lg:text-[clamp(28px,2.3vw,43px)]">
                {experience.title}
              </h3>
  
              <div className="md:max-w-[160px]">
                <h4 className="text-sm font-semibold text-[#E94E1B] lg:text-base">
                  DURATION
                </h4>
  
                <p className="text-sm leading-relaxed lg:text-base">
                  {experience.duration}
                </p>
              </div>
            </div>
  
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
              <div>
                <h4 className="mb-1 text-sm font-semibold text-[#E94E1B] lg:text-base">
                  THE EXPERIENCE
                </h4>
  
                <p className="text-sm leading-[1.45] lg:text-base">
                  {experience.experience}
                </p>
              </div>
  
              <div>
                <h4 className="mb-1 text-sm font-semibold text-[#E94E1B] lg:text-base">
                  WHAT&apos;S INCLUDED
                </h4>
  
                <p className="text-sm leading-[1.45] lg:text-base">
                  {experience.included}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };
  
  export default CardSlice;