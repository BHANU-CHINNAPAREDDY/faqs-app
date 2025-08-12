import './index.css'
import { Component } from 'react'
class FaqItem extends Component{
    faqDetails = this.props.faqDetails
    state ={
        isActive: false
    }
    renderAnswer=()=>{
        const {answerText} =this.faqDetails
        const {isActive} = this.state

        if (isActive){
            return(
                <div className='answer-text'>
                    <hr className='seperator'/>
                    <p className='answer'>
                        {answerText}
                    </p>
                </div>
            )
        }
        return null
    }
    onToggleIsActive =()=>{
        this.setState(prevState=>({isActive : !prevState.isActive}))
    }
    render(){
        const {questionText} = this.faqDetails
        const {isActive} = this.state
        return(
            <li className='faq-container'>
                <div className='question-container'>
                    <h1 className='question'>
                        {questionText}
                    </h1>
                    {isActive?
                        <button type='button' onClick={this.onToggleIsActive} className='toggle-btn'>
                            <img src='https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png' alt='minus' className='toggle-btn-img'/>
                        </button>
                    :
                        <button type='button' onClick={this.onToggleIsActive} className='toggle-btn'>
                            <img src='https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png' alt='plus' className='toggle-btn-img'/>
                        </button>
                    }
                </div>
                {this.renderAnswer()}
            </li>
        )
    }
}
export default FaqItem