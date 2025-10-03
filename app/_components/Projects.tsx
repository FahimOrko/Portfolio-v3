import Image from "next/image";

export default function Projects() {
  return (
    <div id="projects" className="h-screen bg-yellow-400">
      <div className="flex flex-col md:flex-row h-full w-full">
        {/* ---------------------------------------------------------- */}
        {/* Image section */}
        <div className="relative flex h-1/3 w-full md:h-full md:w-1/2 bg-red-200 p-responsive">
          <Image
            fill={true}
            src={"placeholder.svg"}
            alt="profile-pic"
            className="object-scale-down object-center"
          />
        </div>

        {/* ---------------------------------------------------------- */}
        {/* card section  */}
        <div className="flex h-2/3 w-full md:h-full md:w-1/2 bg-red-400 p-responsive">
          <div className="flex flex-col p-responsive">
            <h1 className="big-card-text">The Wild Oasis</h1>
            <div className="h-1 md:h-2 rounded-full w-full bg-black m-responsive-tb" />
          </div>
        </div>
      </div>
    </div>
  );
}
