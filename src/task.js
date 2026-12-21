
function isValidDate(dateString) {
    if (typeof dateString !== 'string') {
        return false;
    }

    const regex = /^\d{4}-\d{2}-\d{2}$/;

    if (!regex.test(dateString)) {
        return false;
    }

    const [year, month, day] = dateString.split('-').map(Number);

    if (year < 1000 || year > 9999) {
        return false;
    }

    const date = new Date(year, month - 1, day);

    return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
    );
}

const priorities = ['urgent', 'high', 'medium', 'low'];

function validateTaskData(validData) {
    
    if(typeof validData.title !== 'string') {
        throw new Error('Title is required');
    } 

    if(validData.title.trim().length === 0) {
        throw new Error('Title is required');
    }

    const normalizedTitle = validData.title.trim();

    let normalizedDescription = null;

    if(validData.description !== null) {
        if(typeof validData.description !== 'string') {
            throw new Error('Description must be a string');
        }

        let trimmedDescription = validData.description.trim();
        
        if(trimmedDescription.length > 0) {
            normalizedDescription = trimmedDescription;
        }
    }

    let normalizedPlannedPomodoros = null;

    if(validData.plannedPomodoros !== "" && validData.plannedPomodoros !== null) {
        let numberPlannedPomodoros = Number(validData.plannedPomodoros);

        if(!Number.isInteger(numberPlannedPomodoros)) {
            throw new Error('This number is not correct');
        }

        if(numberPlannedPomodoros <= 0 ) {
            throw new Error('This number is not correct');
        }

        normalizedPlannedPomodoros = numberPlannedPomodoros;
    }

    if(!priorities.includes(validData.priority)) {
        throw new Error('Invalid priority');
    }

    let normalizedDeadline = null;

    if(validData.deadline !== "" && validData.deadline !== null) {
        if(!isValidDate(validData.deadline)) {
            throw new Error("Invalid deadline");
        }

        normalizedDeadline = validData.deadline;
    } 

    let normalizedScheduledFor = null;
            
    if(validData.scheduledFor !== "" && validData.scheduledFor !== null) {
        if(isValidDate(validData.scheduledFor) === false) {
            throw new Error("Invalid scheduledFor");
        }

        normalizedScheduledFor = validData.scheduledFor;
    }

    if(normalizedDeadline !== null && normalizedScheduledFor !== null) {
        if(normalizedScheduledFor > normalizedDeadline) {
            throw new Error('Scheduled date cannot be after deadline');
        }
    }

    const priority = validData.priority;

    const validTask = {
        title: normalizedTitle,
        description: normalizedDescription,
        priority,
        deadline: normalizedDeadline,
        plannedPomodoros: normalizedPlannedPomodoros,
        scheduledFor: normalizedScheduledFor
    }

    return validTask;
}

function validateDeadline(deadline) {
    const today = new Date();
    const month = today.getMonth() + 1;
    const normalizedMonth = String(month).padStart(2, "0");

    const day = today.getDate();
    const normalizedDay = String(day).padStart(2, "0");

    const year = today.getFullYear();
    const fullDate = `${year}-${normalizedMonth}-${normalizedDay}`;

    if(deadline !== null && deadline < fullDate) {
        throw new Error('Impossible deadline');
    }
}



function createTask({title, description = null, priority = 'medium', deadline = null, scheduledFor = null, plannedPomodoros = null}) {
    const inputData = {
        title,
        description,
        priority,
        deadline,
        scheduledFor,
        plannedPomodoros
    };

    const validatedData = validateTaskData(inputData);
    validateDeadline(validatedData.deadline);

    const id = crypto.randomUUID();
    const createdAt = new Date();
    const systemData = { 
        id,
        createdAt,
        completedAt: null,
        deletedAt: null,
    };

    const task = {
        ...validatedData,
        ...systemData
    };

    return task;
}

export { createTask, validateTaskData, validateDeadline};

