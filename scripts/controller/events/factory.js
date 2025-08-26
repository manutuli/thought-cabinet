

// 
export function eventsFactory(){
    const { getThoughtById, } = fetchAPI
    const { publish, dispatch } = store()

    /**
     * 
     * @param {Event} e 
     * @returns State Update
     */
    function handleSubmit(e){
        e.preventDefault()
        const formData = new FormData(e.target)
        const thought = {
            id : 2,
            name : formData.get("thoughtTitle"),
            description : formData.get("thoughtDescription"),
            image : formData.get("thoughtColor"),
            bonus : 200,
        }
        // createThought(thought)
        publish("submit", dispatch("submit", thought))
        publish("closeForm", {isFormView : false})
    }
    /**
     * 
     * @param {Event} e 
     * @returns State Update
     */
    function handleCloseForm(e){
        e.preventDefault()
        publish("closeForm", {isFormView : false})
    }
    /**
     * 
     * @param {Event} e 
     * @returns State Update
     */
    function handleOpenForm(e){
        e.preventDefault()
        publish("openForm", {isFormView : true})
    }
    // 
    return {
        handleSubmit,
        handleOpenForm,
        handleCloseForm,
    }
}
