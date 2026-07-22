import Image from "next/image";
const MovieCard = () => {
  return (
    <div className="w-60 h-96 border my-3 ">
      <Image
        src="/placeholder.png"
        width={192}
        height={288}
        className="mx-auto mt-3 "
        alt=""
      />
      <div className="pl-5 capitalize font-bold">
        <p className="">title</p>
        <p className="">year:</p>
        <div className="flex justify-between">
          <p className="">rating:</p>{" "}
          <button className="bg-black mr-5">❤️</button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
