
document.addEventListener('DOMContentLoaded', () => {
    
    const mainButtons = document.querySelectorAll('.btn, .btn1, .inv, .ppt'); //Біз әртүрлі кластары бар барлық батырмаларды тауып, оларды бір «себетке» (mainButtons) жинаймыз.
    const targetSection = document.querySelector('.sum'); //Форма орналасқан секцияны табамыз

    mainButtons.forEach(button => { 
        button.addEventListener('click', () => {
            targetSection.scrollIntoView({ behavior: 'smooth' });  //
        });
    });
    const nextBtn = document.querySelector('.next');
    const backBtn = document.querySelector('.back');
    const submitBtn = document.querySelector('.submit');
    nextBtn.addEventListener('click', () => {
        const name = document.querySelector('.name-info').value; //Мы не просто смотрим на поле ввода (input), мы заглядываем внутрь и берем то, что пользователь там напечатал.
        const phone = document.querySelector('.num-info').value;

        if (name && phone) {
            alert(`Спасибо, ${name}! Переходим к следующему шагу.`);
            // Тут можно добавить смену классов для отображения других полей
        } else {
            alert('Пожалуйста, заполните имя и телефон');
        }
    });

    backBtn.addEventListener('click', () => {
        console.log('Пользователь вернулся назад');
        // Логика возврата
    });

    // 3. Отправка финальной формы (внизу страницы)
    const finalSubmitBtn = document.querySelector('.submit');
    finalSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Чтобы страница не перезагружалась
        alert('Ваша заявка успешно отправлена! Менеджер свяжется с вами.');
    });

    // 4. Аккордеон для FAQ (простая реализация)
    const faqItems = document.querySelectorAll('.faq-one, .faq-two, .faq-three, .faq-four, .faq-five, .faq-six');
    
    faqItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            // Находим текст ответа внутри блока (если он есть, как в faq-four)
            const answer = item.querySelector('.ans');
            if (answer) {
                answer.style.display = (answer.style.display === 'none' || answer.style.display === '') ? 'block' : 'none';
            } else {
                alert('Здесь будет текст ответа на вопрос.');  //жоғарыдан шығатын қарапайым хабарлама терезесі.
            }
        });
    });
});