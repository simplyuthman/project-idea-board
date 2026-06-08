const projectStatus = {
  PENDING: {
    description: "Pending Execution",
  },
  SUCCESS: {
    description: "Executed Successfully"
  },
  FAILURE: {
    description: "Execution Failed"
  }
}

class ProjectIdea {
  status = projectStatus.PENDING;

  constructor(title, description) {
    this.title = title;
    this.description = description;
  }
  updateProjectStatus(newStatus) {
    this.status = newStatus;
  }
}

class ProjectIdeaBoard {
  constructor(title) {
    this.title = title;
    this.ideas = [];
  }
  pin(obj) {
    this.ideas.push(obj);
  }
  unpin(obj) {
    const objIndex = this.ideas.findIndex((item) => item.title === obj.title && item.description === obj.description);
    if (objIndex === -1) {
      // alert("this project idea doesn't exist")
      return
    }
    this.ideas.splice(objIndex, 1);
  }
  count() {
    return this.ideas.length;
  }
  formatToString() {
    let ideaCountStr = `${this.title} has ${this.count()} idea(s)\n`;
    if (this.count() === 0) {
      return ideaCountStr;
    }
    this.ideas.forEach((obj) => {
      ideaCountStr += `${obj.title} (${obj.status.description}) - ${obj.description}\n`;
    })
    return ideaCountStr;
  }
}

const emptyBoard = new ProjectIdeaBoard("Empty Board");
console.log(emptyBoard.formatToString());

const smartHomeIdea = new ProjectIdea("Smart Home System", "An integrated system to control lighting, temperature, and security devices remotely.");

const techProjects = new ProjectIdeaBoard("Tech Projects Board");

techProjects.pin(smartHomeIdea);
console.log(techProjects.formatToString());
