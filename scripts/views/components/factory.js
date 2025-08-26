
import { store } from "../../model/store/store.js"
import { eventsFactory } from "../../controller/events/factory.js"
// 
export function componentsFactory(){
    const { subscribe } = store()
    const { 
        handleSubmit, 
        handleOpenForm,
        handleCloseForm, } = eventsFactory()
        // 
    /**
     * 
     * @param {String} type 
     * @param {String} markupID 
     * @param {String} text 
     * @returns 
     */
    function createInput(type, markupID, text){
        const wrapper = document.createElement("span")
        const input = document.createElement("input") 
        const label = document.createElement("label")
        wrapper.classList.add("form-floating")
        input.classList.add("form-control", "mb-4")
        label.classList.add("input-group-text")
        input.setAttribute("type", type)
        input.setAttribute("name", markupID)
        input.setAttribute("id", markupID)
        input.setAttribute("required", "")
        
        label.setAttribute("for", markupID)
        label.textContent = text
        wrapper.appendChild(label)
        wrapper.appendChild(input)
        // 
        return wrapper
    }
    // --------- form --------
    function createThoughtForm(){
        const form = document.createElement("form");
        const btn = document.createElement("button");
        const title = createInput("text", "thoughtTitle", "Give a title to your thought.") 
        const description = createInput("textarea", "thoughtDescription", "Describe your thought.") 
        const color = createInput("color", "thoughtColor", "Choose a color for your thought.") 
        btn.setAttribute("type", "submit")
        form.classList.add("container",  "new-thought-form")
        btn.classList.add("btn", "btn-outline-primary", "new-thought-btn")
        title.classList.add("container")
        color.classList.add("container")
        description.classList.add("container")
        btn.textContent = "Create"
        form.appendChild(title)
        form.appendChild(color)
        form.appendChild(description)
        form.appendChild(btn)
        form.addEventListener("submit", handleSubmit)
        // action
        function submit({thoughtsList}){
            console.log(thoughtsList)
            // 
         }
        subscribe("submit", submit)
        // 
        return form
    }
    /**
     * 
     * @returns {HTMLButtonElement} Open Form Modal
     */ 
    function createFormButton(){
        const button = document.createElement("button")
        button.addEventListener("click", handleOpenForm)
        // action 
        function openForm(currentState){
            const dialog = document.querySelector("dialog")
            dialog.setAttribute("open", "")
            currentState = true
        }
        subscribe("openForm", openForm)
        // 
        return button 
    }
    /** Creates the game ui 
     * 
     * @param {Array} thoughtsList - list of thoughts objects
     * @returns {HTMLElement} - the Main Game UI
     */
    function gameUI(thoughtsList){
        const main = document.createElement("main")
        const slots = createSlotSection()
        const list = createListSection(thoughtsList)
        const info = createInfoSection()
        // const form = createFormModal()
        // -- boostrap --
        // info.classList.add("container", "p-5")
        // list.classList.add("container", "p-5")
        // slots.classList.add("container", "d-flex", "w-50", "flex-wrap")
        // main.classList.add("container-fluid", "col-md")
        // form.classList.add("container", "col-md")
        main.appendChild(slots)
        main.appendChild(list)
        main.appendChild(info)
        // -- form-feature --
        // main.appendChild(form)
        // 
        return main
    }
    function createFormModal(){
        const ui = document.createElement("dialog")
        const closeBtn = document.createElement("button")
        const form = createThoughtForm()
        closeBtn.classList.add("btn", "btn-danger")
        closeBtn.textContent = "Cancel"
        closeBtn.addEventListener("click", handleCloseForm)
        ui.appendChild(closeBtn)
        ui.appendChild(form)
        // action
        function closeForm(currentState){
            const dialog = document.querySelector("dialog[open]")
            dialog.removeAttribute("open")
            currentState = false
        }
        subscribe("closeForm", closeForm)
        // 
        return ui
    }
    // 
    return {
        createThoughtForm,
        createFormButton,
        gameUI,
    }
}
