const Credits = () => {
  return (
    <div className="fixed bottom-4 left-4 text-[9px] text-center z-4000 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 shadow">
      <p>
        Frontend made with ❤️+📻 by{" "}
        <a
          href="https://qrz.com/db/so8kp"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          Kamil SO8KP
        </a>
      </p>
      <p>
        <a
          href="https://github.com/rico-et22/pzk-mapa"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          GitHub
        </a>
      </p>
    </div>
  );
};

export default Credits;
