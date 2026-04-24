import { formatDateForMemory } from "../util";

const MemoryItem = ({ thisMemory, setMemories }) => {
  const deleteHandler = () => {
    setMemories((prevMemories) => {
      const updatedMemories = prevMemories
        .filter((memory) => memory !== thisMemory)
        .sort((a, b) => a.date - b.date);

      localStorage.setItem('stored.memories', JSON.stringify(updatedMemories));
      return updatedMemories;
    });
  };

  const formattedDate = formatDateForMemory(
    new Date(thisMemory.date).toISOString().split('T')[0]
  );

  return (
    <div className="position-relative col-12 border border-secondary rounded my-3 p-3 bg-white">
      <div className="d-flex">
        <h3>{thisMemory.title}</h3>
        <small className="px-1 text-muted align-self-center">{formattedDate}</small>
      </div>
      <button className="close-button" onClick={deleteHandler}>ⓧ</button>
      <p>{thisMemory.description}</p>
    </div>
  );
};

MemoryItem.displayName = 'MemoryItem';
export default MemoryItem;
