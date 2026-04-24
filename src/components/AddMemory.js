import InputWrapper from "./InputWrapper";
import TextInput from "./TextInput";
import DateInput from "./DateInput";
import TextArea from "./TextArea";
import { useState } from "react";
import { localizedTimestamp } from "../util";

const AddMemory = ({ memories, setMemories }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [isValid, setIsValid] = useState({
    title: true,
    date: true,
    description: true,
  });

  const submitHandler = (e) => {
    e.preventDefault();

    const titleValid = title.trim() !== '' && title.trim().split(/\s+/).length === 1;
    const dateValid = date.trim() !== '';
    const descriptionValid = description.trim() !== '';

    setIsValid({
      title: titleValid,
      date: dateValid,
      description: descriptionValid,
    });

    if (titleValid && dateValid && descriptionValid) {
      const newMemory = {
        title: title,
        date: localizedTimestamp(date),
        description: description,
      };

      const updatedMemories = [...memories, newMemory].sort((a, b) => a.date - b.date);

      setMemories(updatedMemories);
      localStorage.setItem('stored.memories', JSON.stringify(updatedMemories));

      setTitle('');
      setDate('');
      setDescription('');
      setIsValid({
        title: true,
        date: true,
        description: true,
      });
    }
  };

  return (
    <form className="needs-validation bg-light p-4">
      <h2>Add A Memory</h2>

      <div className="row g-3">
        <InputWrapper
          columns={6}
          label="Title"
          info="Required and must be 1 word"
          valid={isValid.title}
          validationMessage="Title is required and must be one word."
        >
          <TextInput value={title} updateValue={setTitle} />
        </InputWrapper>

        <InputWrapper
          columns={6}
          label="Date"
          info="Required and must not be a date used by one of the memories below"
          valid={isValid.date}
          validationMessage="Date is required and must not be a date of an existing memory."
        >
          <DateInput value={date} updateValue={setDate} />
        </InputWrapper>
      </div>

      <InputWrapper
        columns={12}
        label="Description of the nice memory"
        info="Required"
        valid={isValid.description}
        validationMessage="Description is required."
      >
        <TextArea value={description} updateValue={setDescription} />
      </InputWrapper>

      <div className="col-12">
        <button
          type="button"
          className="btn btn-primary mt-3"
          onClick={submitHandler}
        >
          Add Memory
        </button>
      </div>
    </form>
  );
};

AddMemory.displayName = 'AddMemory';
export default AddMemory;
