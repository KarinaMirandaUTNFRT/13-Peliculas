import CardMovie from "./CardMovie";

const GridMovie = () => {
  return (
    
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" >
       <CardMovie></CardMovie>    
       
    </div>
  );
};

export default GridMovie;
