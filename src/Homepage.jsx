import React,{useState} from 'react';
import './Homepage.css'
function Chatbox(){
    const [input, setinput] = useState('')
    const [messages, setMessages] = useState([])

    const sendMessage = async ()=>{
        setMessages(prev => [...prev, {role:'user',text:input}])
        setinput('');
        try{
            const response = await fetch(
                'https://51ee-8-228-13-245.ngrok-free.app/chat',  // from Colab
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: input }),
                }
            )
            const data = await response.json()
            const aiReply = data.response
            setMessages(prev => [...prev,{role:'ai', text:aiReply}])
        } 
        catch(error){
            setMessages(prev=>[...prev, {role:'ai', text:'Error:'+ error.message}])
        }
    }

    return(
        <>
            <header id='head'>This AI response from hugging face finetuned model Qwen!</header>
            <div className='chatbox'>
                {messages.map((msg, index)=>(
                    <div key={index} className={msg.role == 'user' ? 'user-bubble':'ai-bubble'}>
                        <p>{msg.text}</p>
                    </div>
                ))}
            </div>
            
            <div className='integration'>
                <button id='add' type='file' onChange={(e) => console.log(e.target.files[0])}>+</button>
                <input type="text" id="Input" value={input} onChange={(e)=> setinput(e.target.value)} name="Input" placeholder="Enter Questions"/>
                <button id='button' onClick={sendMessage}>Send</button>
            </div>
        </>
    );
}
export default Chatbox;