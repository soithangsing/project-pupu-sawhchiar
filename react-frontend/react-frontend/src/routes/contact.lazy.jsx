import {useFormStatus} from 'react-dom'
import { createLazyFileRoute } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import postContact from '../api/postContact'


export const Route = createLazyFileRoute('/contact')({
  component: ContactRoute,
})

function ContactRoute() {
  const mutation = useMutation({
    mutationFn: function(formData) {
      return postContact (
        formData.get("name"),
        formData.get("email"),
        formData.get("message"),
      )
    }
  });

  return (
    <div className="contact">
      <h2>Contact</h2>
      {mutation.isSuccess? (
        <h3>Submitted. Thank you for contacting us. A bot will get back to you shortly.</h3>
      ) : (
        <form action={mutation.mutate}>


            <ContactInput type="text" id="name" name="name" required placeholder='Name'/>

            <ContactInput id="email" name="email" type="email" required placeholder='Email'/>

            <textarea id="message" name="message" required placeholder='Message' />

          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Submitting..." : "Submit"}
          </button>
          {mutation.isError ? (
            <p className="error">There was an error submitting the form. Please try again.</p>
          ) : null}
        </form>
      )}
    </div>
  )
}

function ContactInput(props) {
  const {pending} = useFormStatus()
  return (
    <input disabled={pending} 
     name={props.name} 
     type={props.type}
     placeholder={props.placeholder}
     />
  )
}