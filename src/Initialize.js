import ElCreator from "./ElCreator";
import data from "../assets/ninjas";
export default class Initialize {

	constructor() {
		const elCreator = new ElCreator();
		const ninjas = data.ninjas;
		let i = 0;
		
		const divGrid = [
			{
				el: "div",
				parent: document.body,
				elId: "grid",
			}
		];
		
		elCreator.cme(divGrid);
		
		const gridItems = [
			{
				el: "h1",
				elOpt: "span",
				elOptId: "h1Span",
				parent: grid,
			},
			{
				el: "img",
				parent: grid,
				imgSrc: "little_substance.png"
			},
			{
				el: "h2",
				parent: grid
			},
			{
				el: "p",
				parent: grid
			},
			{
				el: "div",
				elId: "btns",
				parent: grid
			}
		];
		
		elCreator.cme(gridItems);
		
		document.querySelector("#h1Span").textContent = "I’m";
		document.querySelector("h1").append(" a ninja");
		
		document.querySelector("h2").textContent = ninjas[i].title;
		document.querySelector("p").textContent = ninjas[i].text;
		
		const buttons = [
			{
				el: "p",
				elOpt: "span",
				elId: "btnText",
				elOptId: "textSpan",
				textContent: "0",
				parent: btns
			},
			{
				el: "button",
				elId: "btnLft",
				parent: btns,
				textContent: "<"
			},
			{
				el: "button",
				elId: "btnRgt",
				parent: btns,
				textContent: ">"
			}
		];
		
		elCreator.cme(buttons);
		
		document.querySelector("#textSpan").textContent = (i + 1);
		
		document.querySelector("#btnLft").addEventListener("click", event => {
			if (i > 0) {
				i--;
			} else {
				i = 4;
			};

			console.log(i);
			
			document.querySelector("h2").textContent = ninjas[i].title;
			document.querySelector("p").textContent = ninjas[i].text;
			
			document.querySelector("#textSpan").textContent = (i + 1);
		});
		
		document.querySelector("#btnRgt").addEventListener("click", event => {
			if (i < 4) {
				i++;
			} else {
				i = 0;
			};

			console.log(i);
			
			document.querySelector("h2").textContent = ninjas[i].title;
			document.querySelector("p").textContent = ninjas[i].text;
			
			document.querySelector("#textSpan").textContent = (i + 1);
		
		});
		
	} // END constructor
} // END class
