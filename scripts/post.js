export default class Post{
    constructor(id, content, time, audience){
        this.id = id;
        this.content = content
        this.time = time;
        this.audience = audience;
    }

    likes = 0;
    comments = 0;
    shares = 0;

    generateAudienceLogo(audience){
        switch(audience){
            case "public":
                return "🌏";
                break;
            case "friends":
                return "🫂";
                break;
            case "custom":
                return "⚙️";
                break;
            case "only-me":
                return "🔒";
                break;
        }
    }
}