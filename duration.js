document.addEventListener('DOMContentLoaded', function(){
    const monthYear = document.getElementById('month-year');
    const daysContainer = document.getElementById('days');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const selectedDateMessage = document.getElementById('selected-date-message');


    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];


    let curreentDate = new Date();
    curreentDate.setDate(1); // avoids month overflow when stepping from the 31st
    let today = new Date();


    function renderCalender(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const lastDay = new Date(year, month + 1, 0).getDate();


        monthYear.textContent = `${months[month]} ${year}`;


        daysContainer.innerHTML = '';


        // Blank cells so day 1 lands under the right weekday
        for (let i=0; i<firstDay; i++) {
            const blank = document.createElement('span');
            blank.className = 'blank';
            daysContainer.appendChild(blank);
        }

        // Current month's dates
        for (let day=1; day<=lastDay; day++) {
            const dayDiv = document.createElement('button');
            dayDiv.type = 'button';
            dayDiv.textContent = day;
            dayDiv.setAttribute('aria-pressed', 'false');
            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayDiv.classList.add('today');
            }
            dayDiv.addEventListener('click', function(){
                daysContainer.querySelectorAll('button').forEach(cell => {
                    cell.classList.remove('selected');
                    cell.setAttribute('aria-pressed', 'false');
                });
                dayDiv.classList.add('selected');
                dayDiv.setAttribute('aria-pressed', 'true');
                selectedDateMessage.textContent = `The date selected is ${month + 1}/${day}/${year}`;
                sessionStorage.setItem('date', `${month + 1}/${day}/${year}`);
                console.log(`Selected date: ${months[month]} ${day}, ${year}`);
            });
            daysContainer.appendChild(dayDiv);
        }
    }


    prevButton.addEventListener('click', function(){
        curreentDate.setMonth(curreentDate.getMonth() - 1);
        renderCalender(curreentDate);
    });


    nextButton.addEventListener('click', function(){
        curreentDate.setMonth(curreentDate.getMonth() + 1);
        renderCalender(curreentDate);
    });


    renderCalender(curreentDate);
});
