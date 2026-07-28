// // Tiny version of React's rendering engine.

// // Where we have to display
// const mainContainer = document.getElementById("root");

// // This is what we have to render
// const reactElement = {
//     type: "a",
//     props: {
//         href: "https://google.com",
//         target: "_blank"
//     },
//     children: "This comes from reactElement"
// };




// // Function to render
// function customRender(reactElement, container) {
//     //1 st way of doing this 
//     const domElement = document.createElement(reactElement.type);

//     domElement.innerHTML = reactElement.children;

//     domElement.setAttribute("href", reactElement.props.href);
//     domElement.setAttribute("target", reactElement.props.target);
//     container.appendChild(domElement);

//     //this second method get overriden in same tag
//     const domElement2 = document.createElement(reactElement.type);

//     domElement2.innerHTML = reactElement.children;

//     for (const p in reactElement.props) {
//         if (p === 'children') continue;
//         domElement2.setAttribute(p, reactElement.props[p]);
//     }
//     container.appendChild(domElement2);
// }

// // Render into root --> similar to ReactDOM qc
// customRender(reactElement, mainContainer);