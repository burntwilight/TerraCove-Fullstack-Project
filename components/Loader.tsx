
const CutoutTextLoader = ({
    twHeight,
    twLineHeight,
    twBackground,
    imgUrl,
  }: {
    twHeight?: string | 'h-full',
    twLineHeight: string;
    twBackground: string;
    imgUrl: string;
  }) => {
    return (
      <div className={`relative ${twHeight || 'h-full'}`}>
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${imgUrl})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div
          className={`absolute inset-0 animate-pulse z-10 ${twBackground}`}
        />
        <span
          className={`font-black absolute inset-0 z-20 text-center bg-clip-text text-transparent pointer-events-none ${twLineHeight}`}
          style={{
            backgroundImage: `url(${imgUrl})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            fontSize: "clamp(3rem, 12vw, 10rem)"
          }}
        >
          Loading...
        </span>
      </div>
    );
};
  
export default CutoutTextLoader;