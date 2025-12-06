export default class ElCreator {
	constructor() {}
	// Create Element
	ce(element, parent) {
		const elChild = document.createElement(element);
		parent.appendChild(elChild);
	}
	// Create Multiple Elements
	cme(obj) {
		obj.forEach((obj) => {
			const elChild = document.createElement(obj.el);
			if (obj.elId) {
				elChild.id = obj.elId;
			};
			if (obj.elClass) {
				elChild.classList.add(obj.elClass);
			};
			if (obj.textContent) {
				elChild.textContent = obj.textContent;
			};
			if (obj.imgSrc) {
				elChild.src = "../assets/" + obj.imgSrc;
			};
			obj.parent.appendChild(elChild);
			if (obj.elOpt) {
				const elOptChild = document.createElement(obj.elOpt);
				if (obj.elOptId) {
					elOptChild.id = obj.elOptId
				};
				if (obj.elOptClass) {
					elOptChild.classList.add(obj.elOptClass);
				};
				elChild.appendChild(elOptChild);
		}
	});
	}
		
	// Create Element With Class
	cewc(element, parent, elementClass, elementId) {
		const elChild = document.createElement(element);
		elChild.classList.add(elementClass);
		if (!elementId) {
			parent.appendChild(elChild);
		} else {
			elChild.id = elementId;
			parent.appendChild(elChild);
		}
	}
	// Create Element From Array
	cefa(elArray, element, parent) {
		elArray.forEach((elementId, index) => {
			const elChild = document.createElement(element);
			elChild.id = elementId;
			parent.appendChild(elChild);
		});
	}
}
