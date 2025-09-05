import React from "react";
import MusicPlayer from "./MusicPlayer";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	return (
		<div className=" container text-center p-3">


			<h2 className="text-center mt-5">WELCOME TO THE NEWEST MUSIC PLAYER</h2>
			<div>
				<MusicPlayer />
			</div>
			<footer>
				Made by nacho jaeger, with
				love!
			</footer>
		</div>
	);
};

export default Home;