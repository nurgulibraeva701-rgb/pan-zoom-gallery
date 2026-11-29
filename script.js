{  
	
	/*
  *
*/
  // EXPERIMENTAL

	const index = (el) => [...el.parentElement.children].indexOf(el);
	const clamp = (a, min = 0, max = 1) => Math.min(max, Math.max(min, a));
	const keyboard = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter"];
	function init() {
		const stateTransition = {
			state: false,
			transitionrun: function () {
				this.state = true;
			},
			transitionstart: function () {
				this.state = true;
			},
			transitionend: function () {
				this.state = false;
			}
		};
		// keep them low-res for demo purposes only
		const assets = [
			//1 
			"https://images.unsplash.com/photo-1793947543881-76f8c674c7fa?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//2
			"https://images.unsplash.com/photo-1685431243104-177e1b200093?q=80&w=1494&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//3
			"https://images.unsplash.com/photo-1665070762562-8473fe13d094?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//4
			"https://images.unsplash.com/photo-1690408624639-a0155cf37f6c?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//5
			"https://images.unsplash.com/photo-1475568002931-69635cbf7b2d?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//6
			"https://images.unsplash.com/photo-1616330757416-b8452c9bd317?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//7
			"https://images.unsplash.com/photo-1504858130122-1ba6197df62d?q=80&w=1426&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//8
			"https://images.unsplash.com/photo-1596627116762-bb01a46c233b?q=80&w=2063&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//9
			"https://plus.unsplash.com/premium_photo-1675975678518-211eaf77366e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//10
			"https://images.unsplash.com/photo-1545472956-099c7a1a53a6?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//11
			"https://images.unsplash.com/photo-1649339791599-e4335f71965c?q=80&w=1481&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//12
			"https://images.unsplash.com/photo-1529154036614-a60975f5c760?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//13
			"https://images.unsplash.com/photo-1665070762562-8473fe13d094?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//14
			"https://images.unsplash.com/photo-1656572089849-7e9897e28af0?q=80&w=1488&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//15
			"https://images.unsplash.com/photo-1480548004877-593316be2bd5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3Dv",
			//16
			"https://images.unsplash.com/photo-1573419020762-3af44eae75cf?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//17
			"https://images.unsplash.com/photo-1553449077-635dd3a2c74c?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//18
			"https://images.unsplash.com/photo-1662809864034-576ecf05be2d?q=80&w=1421&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
			//19
			"https://images.unsplash.com/photo-1678819339196-65a16f9b1eab?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
		];

		const root = document.documentElement;
		const body = document.body;
		const viewport = document.querySelector(".viewport");
		const canvas = document.querySelector(".canvas");
		const map = document.querySelector(".map");
		const focus = document.querySelector(".focus");
		const back = document.querySelector("#back");
		const zoom = document.querySelector("#zoom");
		let item = canvas.querySelector(".selected");
		let id = index(item);
		let transition = false;
		let coords = {
			x: 0,
			y: 0
		};
		const min = parseFloat(zoom.min);
		const max = parseFloat(zoom.max);
		let scale = min;

		const gridSize = getComputedStyle(root).getPropertyValue("--gridSize");

		const translateCanvas = () => {
			canvas.style.setProperty("--x", coords.x);
			canvas.style.setProperty("--y", coords.y);
		};

		const panningTo = (i) => {
			coords.x = i % gridSize;
			coords.y = Math.floor(i / gridSize);
			translateCanvas();
		};

		const makeSelection = (sel) => {
			item.classList.remove("selected");
			map.children[index(item)].classList.remove("selected");

			item = canvas.children[sel];

			item.classList.add("selected");
			map.children[sel].classList.add("selected");

			id = index(item);
			panningTo(id);
			// setTimeout(()=>{
			// 	root.classList.toggle("open");
			// }, 1100)
		};

		const handleSelection = (ev) => {
			ev.preventDefault();

			if (stateTransition.state) return false;
			if (ev.target === item) return false;
			if (ev.target === ev.currentTarget || ev.target.nodeName === "IMG")
				return false;
			makeSelection(index(ev.target));
			ev.stopPropagation();
		};
		
		const handleOpenImage = (ev) => {
			if (stateTransition.state) return false;

			ev.preventDefault();
			root.classList.toggle("open");
			ev.stopPropagation();
		};

		const handleZoom = (ev) => {
			if (stateTransition.state) return false;

			ev.preventDefault();
			let zoomValue = ev.target.value;
			viewport.style.setProperty("--zoom", zoomValue);
			ev.stopPropagation();
		};

		const handleZoomFromWheel = function (ev) {
			if (stateTransition.state) return false;
			// ev.preventDefault();

			scale += ev.deltaY * -0.1;
			scale = clamp(scale, min, max);
			viewport.style.setProperty("--zoom", scale);
			zoom.value = scale;
		};

		document.addEventListener("wheel", handleZoomFromWheel);

		const handleKeyboard = (ev) => {
			if (stateTransition.state) return false;
			ev.preventDefault();

			let tempX = coords.x,
				tempY = coords.y,
				tempIndex = id,
				max = gridSize - 1;

			switch (ev.keyCode) {
				case 37: // left
					tempX--;
					break;
				case 39: // right
					tempX++;
					break;
				case 38: // up
					tempY--;
					break;
				case 40: // down
					tempY++;
					break;
				case 13: // enter
					handleOpenImage(ev);
					return true;
				default:
					return false;
			}
			coords.x = clamp(tempX, 0, max);
			coords.y = clamp(tempY, 0, max);

			tempIndex = coords.y * gridSize + coords.x; // get index position from x,y

			makeSelection(tempIndex);

			ev.stopPropagation();
		};

		const handleLoad = () => {
			let assetsCount = 0;
			// selection
			panningTo(id);
			map.children[id].classList.add("selected");

			// Append images may fail!
			[...canvas.querySelectorAll("div")].forEach((v, i) => {
				let img = new Image();
				v.innerHTML = "";
				const side = Math.round(Math.min(window.innerWidth, window.innerHeight) * 1.5);
let asset = assets[i]
	.replace("w=1280", "w=" + side)
	.replace("h=800", "h=" + side);
				img.src = asset;
				img.crossOrigin = "";
				img.onload = () => {
					img.alt = "Art id " + i;
					img.width = img.naturalWidth;
					img.height = img.naturalHeight;
					assetsCount++;
					v.appendChild(img);

					if (assetsCount === assets.length) {
						setTimeout(() => {
							root.className = "loaded";
						}, 1000);
					}
				};

				v.classList.add("item");
			});
		};

		const addEvents = () => {
			document.addEventListener("keydown", handleKeyboard);
			canvas.addEventListener("click", handleSelection, false);
			map.addEventListener("click", handleSelection, false);
		};

		const removeEvents = () => {
			document.removeEventListener("keydown", handleKeyboard);
			canvas.removeEventListener("click", handleSelection, false);
			map.removeEventListener("click", handleSelection, false);
		};

		canvas.addEventListener("transitionrun", (event) => {
			stateTransition[event.type]();
			removeEvents();
		});
		canvas.addEventListener("transitionstart", (event) => {
			stateTransition[event.type]();
			body.classList.add("panning");
		});
		canvas.addEventListener("transitionend", (event) => {
			stateTransition[event.type]();
			body.classList.remove("panning");
			addEvents();
		});

		viewport.addEventListener("transitionrun", (event) => {
			stateTransition[event.type]();
		});
		viewport.addEventListener("transitionstart", (event) => {
			stateTransition[event.type]();
			body.classList.add("panning", "panning-on");
		});
		viewport.addEventListener("transitionend", (event) => {
			stateTransition[event.type]();
			body.classList.remove("panning", "panning-on");
		});

		focus.addEventListener("click", handleOpenImage, false);
		back.addEventListener("click", handleOpenImage, false);
		zoom.addEventListener("change", handleZoom);

		addEvents();
		window.addEventListener("load", handleLoad);
	}

	init();
}
