<h2>Ajouter un cours</h2>

<form method="POST" action="/cours">
    @csrf
    <input type="text" name="titre" placeholder="Titre" required>
    <input type="text" name="description" placeholder="Description">

    <select name="professeur_id" required>
        <option value="">-- Professeur --</option>
        @foreach($professeurs as $p)
            <option value="{{ $p->id }}">{{ $p->nom }}</option>
        @endforeach
    </select>

    <button type="submit">Ajouter</button>
</form>

<hr>

<h2>Liste des cours</h2>

@foreach($cours as $c)
    {{ $c->titre }} - {{ $c->description }} ({{ $c->professeur->nom }})

    <form method="POST" action="/cours/{{ $c->id }}" style="display:inline">
        @csrf
        @method('DELETE')
        <button type="submit">Supprimer</button>
    </form>

    <br>
@endforeach
